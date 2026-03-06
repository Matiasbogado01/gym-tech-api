import {
  Injectable,
  ForbiddenException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}

  async createReservation(userId: string, classId: string) {
  const now = new Date();

  // 1️⃣ Buscar clase
  const gymClass = await this.prisma.class.findUnique({
    where: { id: classId },
  });

  if (!gymClass) {
    throw new NotFoundException('Class not found');
  }

  // 2️⃣ No permitir clases pasadas
  if (gymClass.date <= now) {
    throw new ForbiddenException('Cannot reserve past classes');
  }

  // 3️⃣ Buscar usuario
  const user = await this.prisma.user.findUnique({
    where: { id: userId },
  });

  if (!user) {
    throw new NotFoundException('User not found');
  }

  // 4️⃣ Validar suscripción SOLO si es SOCIO
  if (user.role === 'SOCIO') {
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId },
      orderBy: { endDate: 'desc' },
    });

    if (!subscription) {
      throw new ForbiddenException('No subscription found');
    }

    if (subscription.status === 'DEBTOR') {
      throw new ForbiddenException('Subscription in debt');
    }

    if (subscription.status !== 'ACTIVE') {
      throw new ForbiddenException('Subscription not active');
    }

    if (subscription.endDate <= now) {
      throw new ForbiddenException('Subscription expired');
    }
  }

  // 5️⃣ Evitar reserva duplicada
  const existingReservation = await this.prisma.reservation.findUnique({
    where: {
      userId_classId: {
        userId,
        classId,
      },
    },
  });

  if (existingReservation) {
    throw new ConflictException(
      'You already have a reservation for this class',
    );
  }

  // 6️⃣ Contar reservas activas (mejor que include + filter)
  const activeReservationsCount = await this.prisma.reservation.count({
    where: {
      classId,
      status: 'ACTIVE',
    },
  });

  if (activeReservationsCount >= gymClass.capacity) {
    throw new ConflictException('Class is full');
  }

  // 7️⃣ Crear reserva
  const reservation = await this.prisma.reservation.create({
    data: {
      userId,
      classId,
    },
  });

  // 8️⃣ Registrar evento en audit_logs
  await this.prisma.auditLog.create({
    data: {
      userId,
      action: 'CLASS_BOOKING',
    },
  });

  return reservation;
}

  // ✅ MIS RESERVAS
  async getMyReservations(userId: string) {
    return this.prisma.reservation.findMany({
      where: {
        userId,
        status: 'ACTIVE',
      },
      include: {
        class: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

 // ✅ CANCELAR RESERVA
async cancelReservation(
  reservationId: string,
  user: { id: string; role: string },
) {
  const now = new Date();

  const reservation = await this.prisma.reservation.findUnique({
    where: { id: reservationId },
    include: {
      class: true,
    },
  });

  if (!reservation) {
    throw new NotFoundException('Reservation not found');
  }

  if (reservation.status === 'CANCELLED') {
    throw new ConflictException('Reservation already cancelled');
  }

  const isOwner = reservation.userId === user.id;
  const isAdmin = user.role === 'ADMIN';

  if (!isOwner && !isAdmin) {
    throw new ForbiddenException(
      'You are not allowed to cancel this reservation',
    );
  }

  // 🔥 Regla de 2 horas solo aplica al dueño (SOCIO)
  if (!isAdmin) {
    const classStart = new Date(reservation.class.date);
    const diffInMs = classStart.getTime() - now.getTime();
    const diffInHours = diffInMs / (1000 * 60 * 60);

    if (diffInHours < 2) {
      throw new ForbiddenException(
        'You can only cancel up to 2 hours before the class starts',
      );
    }
  }

  const updatedReservation = await this.prisma.reservation.update({
    where: { id: reservationId },
    data: {
      status: 'CANCELLED',
    },
  });

  // 📘 Audit log
  await this.prisma.auditLog.create({
    data: {
      userId: user.id,
      action: 'CLASS_CANCELLATION',
    },
  });

  return updatedReservation;
}
}