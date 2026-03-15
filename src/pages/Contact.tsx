import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, Clock, CheckCircle2, CreditCard, Info } from "lucide-react";
import { Button, Input, Textarea, Card } from "@/components/ui-elements";
import { cn } from "@/lib/utils";

const BOOKING_FEE = 5000;

const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  phone: z.string().min(10, "Valid phone number required"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  brand: z.string().min(2, "Generator brand is required"),
  problem: z.string().min(10, "Please describe the problem briefly"),
  preferredTime: z.string().min(1, "Please select a preferred time"),
  bookingFeeAgreed: z.literal(true, { errorMap: () => ({ message: "You must agree to the booking fee to proceed" }) }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    setIsSubmitting(true);
    // Simulate API call since no backend is provided
    setTimeout(() => {
      console.log("Form submitted:", data);
      setIsSubmitting(false);
      setIsSuccess(true);
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-secondary py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto">
            Book a repair or request a maintenance quote. We're ready to help.
          </p>
        </div>
      </div>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Info Column */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-secondary mb-6">Get in Touch</h3>
                <p className="text-muted-foreground mb-8">
                  For immediate emergency assistance, please call our 24/7 hotline. For routine inquiries, fill out the form.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">Phone / WhatsApp</h4>
                    <a href="tel:+2347068860840" className="text-muted-foreground hover:text-primary transition-colors block mt-1">
                      07068860840
                    </a>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-2 py-0.5 rounded-full mt-2 inline-block">
                      24/7 Emergency Line
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">Email</h4>
                    <a href="mailto:info@powerfixgenerators.ng" className="text-muted-foreground hover:text-primary transition-colors block mt-1">
                      info@powerfixgenerators.ng
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">Workshop Address</h4>
                    <p className="text-muted-foreground mt-1 leading-relaxed">
                      Plot 15, Wuse Zone 5,<br />
                      Abuja, FCT,<br />
                      Nigeria
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary">Working Hours</h4>
                    <p className="text-muted-foreground mt-1">
                      Mon - Sat: 7:00 AM - 7:00 PM<br />
                      Sunday: Emergency Only
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <Card className="p-8 md:p-10 border-border/60 shadow-xl shadow-slate-200/50 relative overflow-hidden">
                
                {isSuccess && (
                  <div className="absolute inset-0 z-10 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8">
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">Request Received!</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Thank you for contacting PowerFix. A technician will call you shortly to confirm your booking.
                    </p>
                    <Button onClick={() => setIsSuccess(false)} variant="outline" className="mt-8">
                      Submit Another Request
                    </Button>
                  </div>
                )}

                <h3 className="text-2xl font-bold text-secondary mb-6">Service Request Form</h3>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-secondary">Full Name <span className="text-red-500">*</span></label>
                      <Input placeholder="John Doe" {...register("name")} className={cn(errors.name && "border-red-500")} />
                      {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-secondary">Phone Number <span className="text-red-500">*</span></label>
                      <Input placeholder="0803..." type="tel" {...register("phone")} className={cn(errors.phone && "border-red-500")} />
                      {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-secondary">Email Address (Optional)</label>
                      <Input placeholder="john@example.com" type="email" {...register("email")} />
                      {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-secondary">Generator Brand/Size <span className="text-red-500">*</span></label>
                      <Input placeholder="e.g. Mikano 40kVA" {...register("brand")} className={cn(errors.brand && "border-red-500")} />
                      {errors.brand && <p className="text-xs text-red-500">{errors.brand.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-secondary">Describe the Problem <span className="text-red-500">*</span></label>
                    <Textarea 
                      placeholder="Generator won't start, strange noise, leaking oil..." 
                      {...register("problem")} 
                      className={cn(errors.problem && "border-red-500")}
                    />
                    {errors.problem && <p className="text-xs text-red-500">{errors.problem.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-secondary">Preferred Time for Visit <span className="text-red-500">*</span></label>
                    <select 
                      {...register("preferredTime")}
                      className={cn(
                        "flex h-12 w-full rounded-lg border border-input bg-background px-4 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary",
                        errors.preferredTime && "border-red-500"
                      )}
                    >
                      <option value="">Select a time...</option>
                      <option value="ASAP">As Soon As Possible (Emergency)</option>
                      <option value="Morning">Morning (8am - 12pm)</option>
                      <option value="Afternoon">Afternoon (12pm - 4pm)</option>
                      <option value="Evening">Evening (4pm - 7pm)</option>
                    </select>
                    {errors.preferredTime && <p className="text-xs text-red-500">{errors.preferredTime.message}</p>}
                  </div>

                  {/* Booking Fee Notice */}
                  <div className="rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                        <CreditCard size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-secondary text-base flex items-center gap-2">
                          Booking Fee
                          <span className="text-xl font-bold text-primary">₦{BOOKING_FEE.toLocaleString()}</span>
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                          A non-refundable booking fee of <strong>₦{BOOKING_FEE.toLocaleString()}</strong> is required to confirm your service appointment. This fee is deducted from your final repair bill.
                        </p>
                        <div className="flex items-start gap-2 mt-3 text-xs text-muted-foreground bg-white rounded-lg p-3 border border-border">
                          <Info size={14} className="text-primary shrink-0 mt-0.5" />
                          <span>Payment details will be sent to you via WhatsApp/SMS after form submission. Your slot is secured once payment is confirmed.</span>
                        </div>
                      </div>
                    </div>

                    <label className={cn(
                      "flex items-start gap-3 cursor-pointer group",
                      errors.bookingFeeAgreed && "text-red-500"
                    )}>
                      <input
                        type="checkbox"
                        {...register("bookingFeeAgreed")}
                        className="mt-1 w-4 h-4 accent-primary shrink-0 cursor-pointer"
                      />
                      <span className="text-sm text-secondary leading-relaxed">
                        I understand and agree to pay the <strong>₦{BOOKING_FEE.toLocaleString()} booking fee</strong> to confirm my appointment.
                      </span>
                    </label>
                    {errors.bookingFeeAgreed && (
                      <p className="text-xs text-red-500 pl-7">{errors.bookingFeeAgreed.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" className="w-full" isLoading={isSubmitting}>
                    {isSubmitting ? "Submitting Request..." : "Submit & Pay Booking Fee"}
                  </Button>
                </form>
              </Card>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
