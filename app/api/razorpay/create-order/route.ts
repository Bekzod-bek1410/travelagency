import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_mocked",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "mocked_secret",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { packageId } = body;

    let amount = 10000;
    if (packageId === "maldives-escape") amount = 1250000; // in cents
    if (packageId === "swiss-alps") amount = 980000;
    if (packageId === "kyoto-retreat") amount = 1420000;

    const options = {
      amount,
      currency: "USD",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
    };

    const order = await razorpay.orders.create(options);
    return NextResponse.json(order);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
