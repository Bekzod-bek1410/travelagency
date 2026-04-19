"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  dates: z.string().min(1, "Travel dates are required"),
  packageId: z.string().min(1, "Please select a package"),
});

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    try {
      // 1. Create order
      const response = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId: values.packageId }),
      });
      
      const order = await response.json();

      // 2. Load Razorpay script
      const loadRazorpay = () => new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });

      const res = await loadRazorpay();
      if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        setIsSubmitting(false);
        return;
      }

      // 3. Initialize checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_mocked",
        amount: order.amount,
        currency: order.currency,
        name: "Sayohatchi",
        description: "Luxury Travel Package Booking",
        order_id: order.id,
        prefill: {
          name: values.fullName,
          email: values.email,
          contact: values.phone,
        },
        theme: {
          color: "#1FB4B4", 
        },
      };

      // @ts-expect-error window.Razorpay injected by checkout.js
      const paymentObject = new window.Razorpay(options);
      paymentObject.open();

    } catch (error) {
      console.error(error);
      alert("Error initializing checkout");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="py-24 px-6 md:px-12 bg-[#fafafa]">
      <div className="max-w-3xl mx-auto bg-white p-10 md:p-16 shadow-2xl rounded-sm">
        <h2 className="text-3xl md:text-5xl font-serif text-center mb-8 tracking-lux-wide">Reserve Your Journey</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/60">Full Name</label>
              <input 
                {...register("fullName")}
                className="w-full border-b border-foreground/20 py-3 bg-transparent focus:outline-none focus:border-accent transition-colors"
                placeholder="John Doe"
              />
              {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName.message}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/60">Email Address</label>
              <input 
                {...register("email")}
                type="email"
                className="w-full border-b border-foreground/20 py-3 bg-transparent focus:outline-none focus:border-accent transition-colors"
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-red-500 text-xs">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/60">Phone Number</label>
              <input 
                {...register("phone")}
                className="w-full border-b border-foreground/20 py-3 bg-transparent focus:outline-none focus:border-accent transition-colors"
                placeholder="+1 (555) 000-0000"
              />
              {errors.phone && <p className="text-red-500 text-xs">{errors.phone.message}</p>}
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/60">Travel Dates</label>
              <input 
                {...register("dates")}
                placeholder="MM/DD/YYYY - MM/DD/YYYY"
                className="w-full border-b border-foreground/20 py-3 bg-transparent focus:outline-none focus:border-accent transition-colors"
              />
              {errors.dates && <p className="text-red-500 text-xs">{errors.dates.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-foreground/60">Select Package</label>
            <select 
              {...register("packageId")}
              className="w-full border-b border-foreground/20 py-3 bg-transparent focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Choose an experience...</option>
              <option value="maldives-escape">The Maldivian Solitude</option>
              <option value="swiss-alps">Alpine Elegance</option>
              <option value="kyoto-retreat">Kyoto Zen Retreat</option>
            </select>
            {errors.packageId && <p className="text-red-500 text-xs">{errors.packageId.message}</p>}
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full mt-8 bg-foreground text-white py-5 tracking-lux-wider uppercase hover:bg-accent transition-colors duration-500 disabled:opacity-50"
          >
            {isSubmitting ? "Processing..." : "Confirm Reservation"}
          </button>
        </form>
      </div>
    </section>
  );
}
