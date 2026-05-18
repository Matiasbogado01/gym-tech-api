import { Injectable } from '@nestjs/common';
import { MercadoPagoConfig, Preference } from 'mercadopago';

@Injectable()
export class PaymentsService {
  private client: MercadoPagoConfig;

  constructor() {
    this.client = new MercadoPagoConfig({
      accessToken: process.env.MP_ACCESS_TOKEN!,
    });
  }

  async createPayment(data: any) {
    const preference = new Preference(this.client);

    const result = await preference.create({
      body: {
       items: [
  {
    id: "plan_" + Date.now(), // 🔥 esto soluciona el error
    title: data.name,
    unit_price: Number(data.price),
    quantity: 1,
  },
        ],
        back_urls: {
          success: 'http://localhost:5173/success',
          failure: 'http://localhost:5173/error',
        },
        auto_return: 'approved',
      },
    });

    return result.init_point;
  }
}