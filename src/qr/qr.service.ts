import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class QrService {
  constructor(private prisma: PrismaService, private jwtService: JwtService,) {}
async createSession() {
  const token = crypto.randomUUID();

  await this.prisma.qrSession.create({
    data: {
      token,
      status: 'pending',
    },
  });

  return { token };
}
async getStatus(token: string) {
  const session = await this.prisma.qrSession.findUnique({
    where: { token },
  });

  if (!session) {
    return { status: 'invalid' };
  }

  // 🔥 si está aprobado → generar JWT
  if (session.status === 'approved' && session.userId) {
    const jwt = this.jwtService.sign({
      sub: session.userId,
    });

    return {
      status: 'approved',
      access_token: jwt,
    };
  }

  return {
    status: session.status,
  };
}

async approve(token: string, userId: string) {
  const session = await this.prisma.qrSession.update({
    where: { token },
    data: {
      status: 'approved',
      userId,
    },
  });

  // 🔥 GENERAR JWT REAL
  const jwt = this.jwtService.sign({
    sub: userId,
  });

  return {
    message: 'QR aprobado',
    access_token: jwt,
  };
}
}