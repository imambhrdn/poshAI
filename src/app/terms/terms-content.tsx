"use client";

import React from 'react';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FileText, AlertTriangle, Shield, Users, DollarSign, CreditCard } from 'lucide-react';

export function TermsOfServiceContent() {
  const lastUpdated = "January 15, 2024";

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Terms of Service</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center space-x-3">
          <FileText className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Terms of Service</h1>
        </div>

        <p className="text-lg text-muted-foreground">
          These terms govern your use of PoshAI&apos;s AI-powered plushie generation service.
        </p>

        <div className="text-sm text-muted-foreground">
          <p>Last updated: {lastUpdated}</p>
        </div>
      </div>

      {/* Important Notice */}
      <Card className="border-yellow-200 bg-yellow-50">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-yellow-800 mb-2">Important Notice</h3>
              <p className="text-yellow-700">
                By creating an account and using PoshAI, you agree to these terms. If you don&apos;t agree,
                please do not use our service. These terms create a legally binding agreement between
                you and PoshAI Inc.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="prose prose-gray max-w-none space-y-8">
        <section>
          <h2>1. Acceptance of Terms</h2>

          <p>By accessing and using PoshAI, you accept and agree to be bound by these Terms of Service.
          If you do not agree to these terms, you may not use our service.</p>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="font-semibold">Your agreement includes:</p>
            <ul>
              <li>✓ These Terms of Service</li>
              <li>✓ Our Privacy Policy</li>
              <li>✓ Any applicable platform-specific terms</li>
              <li>✓ Community guidelines and usage policies</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>2. Service Description</h2>

          <p>PoshAI is an AI-powered platform that:</p>
          <ul>
            <li>Transforms user-uploaded images into custom plushie designs</li>
            <li>Provides various artistic styles and customization options</li>
            <li>Offers tools for managing and organizing generated content</li>
            <li>Provides download options in multiple formats</li>
          </ul>

          <h3>Service Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <h4 className="font-semibold">Core Features</h4>
              <ul className="text-sm space-y-1">
                <li>• Image upload and processing</li>
                <li>• AI-powered generation</li>
                <li>• Multiple artistic styles</li>
                <li>• Download functionality</li>
              </ul>
            </Card>
            <Card className="p-4">
              <h4 className="font-semibold">Premium Features</h4>
              <ul className="text-sm space-y-1">
                <li>• Batch processing</li>
                <li>• Priority generation</li>
                <li>• Advanced customization</li>
                <li>• Commercial licensing</li>
              </ul>
            </Card>
          </div>
        </section>

        <section>
          <h2>3. User Accounts and Responsibilities</h2>

          <h3>Account Requirements</h3>
          <ul>
            <li>You must be at least 13 years old to use PoshAI</li>
            <li>Provide accurate and complete registration information</li>
            <li>Maintain the security of your account credentials</li>
            <li>Not share your account with others</li>
            <li>Notify us immediately of unauthorized use</li>
          </ul>

          <h3>User Responsibilities</h3>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="font-semibold text-red-800 mb-2">You are responsible for:</h4>
            <ul className="text-red-700 space-y-1">
              <li>• All content you upload to our service</li>
              <li>• Ensuring you have rights to uploaded images</li>
              <li>• Compliance with applicable laws</li>
              <li>• Activities conducted through your account</li>
              <li>• Any damage caused by misuse of your account</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>4. Acceptable Use Policy</h2>

          <h3>Prohibited Content</h3>
          <p>You may not upload or generate content that:</p>
          <ul>
            <li>Violates any law or regulation</li>
            <li>Infringes on intellectual property rights</li>
            <li>Contains explicit, offensive, or harmful content</li>
            <li>Depicts violence, hate speech, or discrimination</li>
            <li>Includes personal information of others without consent</li>
            <li>Contains watermarks or copyrighted material you don&apos;t own</li>
          </ul>

          <h3>Prohibited Activities</h3>
          <ul>
            <li>Attempting to reverse engineer our AI algorithms</li>
            <li>Using the service for illegal or harmful purposes</li>
            <li>Interfering with service operation or security</li>
            <li>Creating accounts for fraudulent purposes</li>
            <li>Violating the rights of others</li>
          </ul>
        </section>

        <section>
          <h2>5. Intellectual Property Rights</h2>

          <h3>Your Content</h3>
          <p>You retain ownership of:</p>
          <ul>
            <li>Images you upload to our service</li>
            <li>Plushie designs generated from your images</li>
            <li>Your account settings and preferences</li>
          </ul>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-semibold text-blue-800 mb-2">What You Grant Us:</h4>
            <ul className="text-blue-700 space-y-1">
              <li>• License to process your images for generation</li>
              <li>• Right to store content as needed for service delivery</li>
              <li>• Permission to use anonymous data for service improvement</li>
              <li>• No rights to publicly display your content without consent</li>
            </ul>
          </div>

          <h3>Service Rights</h3>
          <p>PoshAI owns and retains all rights to:</p>
          <ul>
            <li>The AI algorithms and generation technology</li>
            <li>Platform software and user interface</li>
            <li>Pre-existing design elements and style templates</li>
            <li>Service trademarks and branding</li>
          </ul>
        </section>

        <section>
          <h2>6. Payment Terms and Subscription</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <div className="flex items-center space-x-2 mb-2">
                <CreditCard className="h-5 w-5 text-green-600" />
                <h4 className="font-semibold">Payment Methods</h4>
              </div>
              <ul className="text-sm">
                <li>• Credit/Debit cards</li>
                <li>• PayPal</li>
                <li>• Bank transfers (Enterprise)</li>
                <li>• Cryptocurrency (selected regions)</li>
              </ul>
            </Card>
            <Card className="p-4">
              <div className="flex items-center space-x-2 mb-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <h4 className="font-semibold">Billing Cycle</h4>
              </div>
              <ul className="text-sm">
                <li>• Monthly subscriptions</li>
                <li>• Annual plans (20% discount)</li>
                <li>• Custom enterprise contracts</li>
                <li>• Pay-as-you-go options</li>
              </ul>
            </Card>
          </div>

          <h3>Subscription Terms</h3>
          <ul>
            <li>Subscriptions auto-renew unless cancelled</li>
            <li>Prices may change with 30 days notice</li>
            <li>No refunds for partial months</li>
            <li>Unused credits expire according to plan terms</li>
          </ul>
        </section>

        <section>
          <h2>7. Service Availability and Performance</h2>

          <h3>Service Level</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Uptime</Badge>
              <span>99.5% monthly uptime target</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Response Time</Badge>
              <span>Processing: 30-180 seconds</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Support</Badge>
              <span>24/7 for Enterprise, Business hours for others</span>
            </div>
          </div>

          <h3>Maintenance and Updates</h3>
          <p>We may occasionally:</p>
          <ul>
            <li>Perform scheduled maintenance with advance notice</li>
            <li>Update features and functionality</li>
            <li>Temporarily limit service for technical issues</li>
            <li>Discontinue features with reasonable notice</li>
          </ul>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <h3 className="font-semibold text-orange-800 mb-2">Important Limitations:</h3>
            <ul className="text-orange-700 space-y-1">
              <li>• Service provided &quot;as-is&quot; without warranties</li>
              <li>• We&apos;re not liable for lost profits or data</li>
              <li>• Maximum liability limited to subscription fees</li>
              <li>• No liability for third-party service disruptions</li>
              <li>• User assumes all generation-related risks</li>
            </ul>
          </div>

          <p>These limitations apply to the fullest extent permitted by law.</p>
        </section>

        <section>
          <h2>9. Termination</h2>

          <h3>Termination by You</h3>
          <p>You may terminate your account at any time by:</p>
          <ul>
            <li>Contacting customer support</li>
            <li>Using account deletion in settings</li>
            <li>Canceling auto-renewal for subscriptions</li>
          </ul>

          <h3>Termination by PoshAI</h3>
          <p>We may terminate accounts for:</p>
          <ul>
            <li>Violation of these terms</li>
            <li>Illegal or harmful activities</li>
            <li>Non-payment of fees</li>
            <li>Extended inactivity (free accounts)</li>
          </ul>

          <h3>Effect of Termination</h3>
          <ul>
            <li>Immediate loss of service access</li>
            <li>Data deletion according to privacy policy</li>
            <li>No refunds for partial periods</li>
            <li>Obligation to pay outstanding fees</li>
          </ul>
        </section>

        <section>
          <h2>10. Dispute Resolution</h2>

          <h3>Governing Law</h3>
          <p>These terms are governed by the laws of [State/Country], without regard to conflict of law principles.</p>

          <h3>Arbitration</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p>Most disputes will be resolved through binding arbitration rather than in court:</p>
            <ul>
              <li>Informal resolution attempt first</li>
              <li>Arbitration through neutral service</li>
              <li>Individual arbitration only (no class actions)</li>
              <li>Costs shared between parties</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>11. General Provisions</h2>

          <h3>Changes to Terms</h3>
          <p>We may update these terms with:</p>
          <ul>
            <li>30 days notice for significant changes</li>
            <li>14 days notice for minor updates</li>
            <li>Email notification to registered users</li>
            <li>In-app notice for active users</li>
          </ul>

          <h3>Severability</h3>
          <p>If any provision of these terms is found to be unenforceable, the remaining provisions will remain in full effect.</p>

          <h3>Entire Agreement</h3>
          <p>These terms constitute the entire agreement between you and PoshAI regarding the service.</p>
        </section>

        <section>
          <h2>12. Contact Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-semibold">Legal Inquiries</h3>
              <p>Email: <a href="mailto:legal@posh-ai.com" className="text-primary">legal@posh-ai.com</a></p>
              <p>Phone: 1-800-LEGAL-AI</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold">Support</h3>
              <p>Email: <a href="mailto:support@posh-ai.com" className="text-primary">support@posh-ai.com</a></p>
              <p>Help Center: <Link href="/help" className="text-primary">posh-ai.com/help</Link></p>
            </Card>
          </div>

          <div className="mt-4 p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">PoshAI Inc.</h3>
            <p className="text-sm text-muted-foreground">
              123 AI Drive, Tech Valley, CA 94025<br />
              Registered in Delaware, USA<br />
              VAT: US123456789
            </p>
          </div>
        </section>
      </div>

      {/* Agreement Confirmation */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-green-800 mb-2">By continuing to use PoshAI:</h3>
              <ul className="text-green-700 space-y-1">
                <li>• You confirm you have read and understood these terms</li>
                <li>• You agree to be bound by these terms and conditions</li>
                <li>• You acknowledge this is a legally binding agreement</li>
                <li>• You accept all terms outlined above</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Related Documents</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/privacy">Privacy Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/acceptable-use">Acceptable Use Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dmca">DMCA Policy</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}