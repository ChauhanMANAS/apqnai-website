import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Users, Building, GraduationCap, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Layout } from "@/components/layout/Layout";
import { Section, SectionHeader } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  organization: z.string().optional(),
  inquiryType: z.enum(["academic", "industry", "research"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const inquiryTypes = [
  {
    value: "academic",
    label: "Academic Collaboration",
    icon: <GraduationCap className="w-5 h-5" />,
    description: "Joint research, student programs, visiting positions",
  },
  {
    value: "industry",
    label: "Industry Partnership",
    icon: <Building className="w-5 h-5" />,
    description: "Technology licensing, joint development, integration",
  },
  {
    value: "research",
    label: "Research Inquiry",
    icon: <Users className="w-5 h-5" />,
    description: "Technical questions, publication inquiries, methodology",
  },
];

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      inquiryType: "research",
    },
  });

  const selectedType = watch("inquiryType");

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name: data.name,
          email: data.email,
          organization: data.organization || null,
          inquiry_type: data.inquiryType,
          message: data.message,
        });

      if (error) throw error;

      toast({
        title: "Message sent successfully",
        description: "We'll review your inquiry and respond as soon as possible.",
      });
      
      reset();
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Error sending message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <Section className="pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <span className="text-primary text-sm font-medium uppercase tracking-widest mb-4 block">
            Contact
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Get in{" "}
            <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We welcome inquiries from researchers, industry partners, and institutions 
            interested in photonic quantum computing collaboration.
          </p>
        </motion.div>
      </Section>

      {/* Contact Form */}
      <Section className="pt-0">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Inquiry Type Selection */}
              <div>
                <Label className="text-foreground mb-4 block">Type of Inquiry</Label>
                <RadioGroup
                  value={selectedType}
                  onValueChange={(value) => setValue("inquiryType", value as ContactFormData["inquiryType"])}
                  className="grid md:grid-cols-3 gap-4"
                >
                  {inquiryTypes.map((type) => (
                    <label
                      key={type.value}
                      className={`relative flex flex-col p-4 rounded-xl border cursor-pointer transition-all ${
                        selectedType === type.value
                          ? "border-primary bg-primary/5"
                          : "border-border bg-card/50 hover:border-primary/30"
                      }`}
                    >
                      <RadioGroupItem value={type.value} className="sr-only" />
                      <div className="flex items-center gap-2 mb-2">
                        <span className={selectedType === type.value ? "text-primary" : "text-muted-foreground"}>
                          {type.icon}
                        </span>
                        <span className="font-medium text-foreground">{type.label}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{type.description}</p>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              {/* Name & Email */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-foreground mb-2 block">Name *</Label>
                  <Input
                    id="name"
                    {...register("name")}
                    className="bg-card border-border"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email" className="text-foreground mb-2 block">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="bg-card border-border"
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Organization */}
              <div>
                <Label htmlFor="organization" className="text-foreground mb-2 block">
                  Organization (optional)
                </Label>
                <Input
                  id="organization"
                  {...register("organization")}
                  className="bg-card border-border"
                  placeholder="University, company, or institution"
                />
              </div>

              {/* Message */}
              <div>
                <Label htmlFor="message" className="text-foreground mb-2 block">Message *</Label>
                <Textarea
                  id="message"
                  {...register("message")}
                  className="bg-card border-border min-h-[150px]"
                  placeholder="Describe your inquiry, research interests, or collaboration proposal..."
                />
                {errors.message && (
                  <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              {/* Submit */}
              <Button
                type="submit"
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <Mail className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Direct Contact</h3>
              <p className="text-muted-foreground text-sm mb-4">
                For time-sensitive matters, you can reach our research team directly.
              </p>
              <a
                href="mailto:research@apqnai.com"
                className="text-primary hover:text-primary/80 transition-colors text-sm"
              >
                research@apqnai.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">Partnership Philosophy</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                APQNAI prioritizes collaborations that advance fundamental research and 
                contribute to the broader scientific community. We seek partners who share 
                our commitment to rigorous methodology and open science principles.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="p-6 rounded-xl bg-card/50 border border-border"
            >
              <h3 className="text-lg font-semibold text-foreground mb-4">Response Time</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We typically respond to inquiries within 5-7 business days. Academic 
                collaboration requests may require additional review time.
              </p>
            </motion.div>
          </div>
        </div>
      </Section>
    </Layout>
  );
}
