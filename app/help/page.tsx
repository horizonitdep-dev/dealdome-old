import { Mail, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Help & Support
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re here to assist you. Find answers to common questions or
            reach out to us directly.
          </p>
        </div>

        {/* Contact Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-semibold mb-8 text-center">
            Contact Us
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Email */}
            <div className="flex items-center gap-4 p-6 rounded-lg border bg-card">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-1">Email Support</h3>
                <a
                  href="mailto:support@example.com"
                  className="text-primary hover:underline"
                >
                  support@example.com
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 p-6 rounded-lg border bg-card">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-1">Phone Support</h3>
                <a
                  href="tel:+15551234567"
                  className="text-primary hover:underline"
                >
                  +1 (555) 123-4567
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section>
          <h2 className="text-2xl font-semibold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How do I reset my password?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  To reset your password, click on the `Forgot Password` link on
                  the login page. Enter your email address, and we&apos;ll send
                  you a secure link to create a new password. The link will
                  expire after 24 hours for security purposes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How can I update my account information?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  You can update your account information by logging into your
                  account and navigating to the `Profile` or `Account Settings`
                  section. From there, you can modify your personal details,
                  contact information, and preferences. Don&apos;t forget to
                  save your changes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  What are your business hours for support?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  Our support team is available Monday through Friday from 9:00
                  AM to 6:00 PM EST. For urgent matters outside of business
                  hours, please send us an email and we&apos;ll respond as soon
                  as possible on the next business day.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How do I cancel my subscription?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  To cancel your subscription, go to your account settings and
                  select `Billing` or `Subscription.` Click on `Cancel
                  Subscription` and follow the prompts. Your subscription will
                  remain active until the end of your current billing period.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  Do you offer refunds?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  We offer a 30-day money-back guarantee for new subscribers. If
                  you&apos;re not satisfied with our service within the first 30
                  days, contact our support team for a full refund. Refunds for
                  subsequent billing periods are evaluated on a case-by-case
                  basis.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  How do I contact technical support?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  For technical issues, you can reach our support team via email
                  at support@example.com or call us at +1 (555) 123-4567. Please
                  include details about the issue you&apos;re experiencing, your
                  browser/device information, and any error messages you&apos;ve
                  encountered.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>
    </div>
  );
}
