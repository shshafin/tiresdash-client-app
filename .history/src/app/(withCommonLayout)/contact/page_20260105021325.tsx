"use client";

import { Button } from "@heroui/button";
import FXInput from "@/src/components/form/FXInput";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Textarea } from "@heroui/input";
import { useCreateContact } from "@/src/hooks/contact.hook";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  MessageSquare,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const methods = useForm();
  const { handleSubmit, register, reset } = methods;

  const { mutate: handleCreateContact, isPending: createContactPending } =
    useCreateContact({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_CONTACTS"] });
        toast.success("Message received! We'll get back to you shortly.");
        reset();
      },
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    handleCreateContact({
      name: data.name,
      address: data.address,
      contactInfo: data.contactInfo,
      description: data.description,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#08090a] font-sans overflow-x-hidden">
      {/* 🏎️ Hero Section: High Impact */}
      <section className="relative bg-gray-900 dark:bg-[#0f1115] pt-32 pb-20 px-6 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-600/10 skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange-600/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center md:text-left space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-600/10 border border-orange-600/20 text-orange-500 mb-2">
              <Zap
                size={14}
                className="fill-current"
              />
              <span className="text-[10px] font-black uppercase tracking-widest italic">
                Fast Response Guaranteed
              </span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-tight">
              Connect with{" "}
              <span className="text-orange-600 text-glow">Tiresdash</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl font-medium italic">
              Experience USA's premium tire service. Whether it's a fleet
              inquiry or a personal vehicle, we're geared up to help.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 🏁 Main Content */}
      <section className="py-12 px-6 max-w-7xl mx-auto -mt-10 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 🛠️ Sidebar Info: The "Helpful" Guide */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 bg-white dark:bg-[#0f1115] rounded-[32px] shadow-xl border border-gray-100 dark:border-gray-800">
              <h3 className="text-xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white mb-6">
                Contact Info
              </h3>

              <div className="space-y-6">
                {[
                  {
                    icon: <Mail />,
                    label: "Email Support",
                    val: "info@tiresdash.com",
                    color: "text-blue-500",
                  },
                  {
                    icon: <Phone />,
                    label: "Direct Call",
                    val: "(561) 232-3230",
                    color: "text-orange-600",
                  },
                  {
                    icon: <MapPin />,
                    label: "Headquarters",
                    val: "Boynton Beach, FL, USA",
                    color: "text-rose-500",
                  },
                  {
                    icon: <Clock />,
                    label: "Operating Hours",
                    val: "Mon - Sat: 9 AM - 6 PM",
                    color: "text-emerald-500",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-4 group">
                    <div
                      className={`p-3 rounded-xl bg-gray-50 dark:bg-gray-900 ${item.color} group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm font-bold text-gray-700 dark:text-white">
                        {item.val}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Support Trust Badge */}
            <div className="p-8 bg-orange-600 rounded-[32px] text-white shadow-xl shadow-orange-600/20 relative overflow-hidden group">
              <ShieldCheck
                size={100}
                className="absolute -right-5 -bottom-5 opacity-20 rotate-12 group-hover:scale-110 transition-transform duration-500"
              />
              <div className="relative z-10 space-y-2">
                <h4 className="text-lg font-black uppercase italic tracking-tight">
                  Expert Guidance
                </h4>
                <p className="text-xs font-bold opacity-90 leading-relaxed">
                  Not sure which tires fit your budget? Our specialists provide
                  no-obligation consultations for fleets and individuals.
                </p>
              </div>
            </div>
          </div>

          {/* 📝 The Form: Top Notch & Sharp */}
          <div className="lg:col-span-8 bg-white dark:bg-[#0f1115] rounded-[32px] shadow-2xl p-6 md:p-12 border border-gray-100 dark:border-gray-800">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-2 text-orange-600">
                <MessageSquare size={20} />
                <span className="text-xs font-black uppercase tracking-[0.3em] italic">
                  Inquiry Form
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
                Send us a <span className="text-orange-600">Message</span>
              </h2>
            </div>

            <FormProvider {...methods}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                      Full Name
                    </p>
                    <FXInput
                      label=""
                      name="name"
                      required
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                      Location/Address
                    </p>
                    <FXInput
                      label=""
                      name="address"
                      required
                      placeholder="City, State"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                      Email or Phone Number
                    </p>
                    <FXInput
                      label=""
                      name="contactInfo"
                      required
                      placeholder="how can we reach you?"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                    Project Details / Question
                  </p>
                  <Textarea
                    variant="bordered"
                    placeholder="Describe your tire needs or specific inquiry here..."
                    minRows={5}
                    {...register("description", { required: true })}
                    className="w-full text-sm font-medium"
                    classNames={{
                      inputWrapper:
                        "rounded-2xl border-gray-200 dark:border-gray-800 bg-slate-50/50 dark:bg-gray-900/50 focus-within:!border-orange-500 transition-all px-4",
                    }}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight max-w-[250px] leading-relaxed italic">
                    By submitting, you agree to our terms. We usually respond
                    within{" "}
                    <span className="text-orange-600 underline">
                      2 business hours
                    </span>
                    .
                  </p>
                  <Button
                    type="submit"
                    disabled={createContactPending}
                    className="w-full sm:w-auto px-10 py-7 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-xl shadow-orange-600/30 transition-all active:scale-95">
                    {createContactPending ? "Transmitting..." : "Send Message"}
                  </Button>
                </div>
              </form>
            </FormProvider>
          </div>
        </div>
      </section>

      {/* 🏁 Bottom Trust Section */}
      <section className="py-20 px-6 bg-slate-100 dark:bg-[#0f1115] border-t border-gray-200 dark:border-gray-800 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white leading-tight">
            USA's Trusted <span className="text-orange-600">Tire Network</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto italic">
            From Boynton Beach to the whole of FL, we're dedicated to your
            safety. Tiresdash isn't just about selling tires; it's about
            engineering a better drive.
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-40 grayscale pt-6">
            <span className="font-black italic text-2xl tracking-tighter">
              PERFORMANCE
            </span>
            <span className="font-black italic text-2xl tracking-tighter">
              DURABILITY
            </span>
            <span className="font-black italic text-2xl tracking-tighter">
              SAFETY
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
