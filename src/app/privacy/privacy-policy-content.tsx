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
import { Shield, Eye, Lock, Database, UserCheck, Calendar } from 'lucide-react';

export function PrivacyPolicyContent() {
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
              <BreadcrumbPage>Privacy Policy</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
        </div>

        <p className="text-lg text-muted-foreground">
          Your privacy is important to us. This policy explains how PoshAI collects, uses, and protects your data.
        </p>

        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Last updated: {lastUpdated}</span>
        </div>
      </div>

      {/* Key Principles */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Lock className="h-6 w-6 text-primary mr-2" />
            Our Privacy Commitment
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <Eye className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Transparency</h3>
                <p className="text-sm text-muted-foreground">We&apos;re clear about what data we collect and why</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Shield className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Security</h3>
                <p className="text-sm text-muted-foreground">Your data is protected with enterprise-grade security</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <UserCheck className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Control</h3>
                <p className="text-sm text-muted-foreground">You control your data and can delete it anytime</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Database className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold">Limited Collection</h3>
                <p className="text-sm text-muted-foreground">We only collect data necessary for our service</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="prose prose-gray max-w-none space-y-8">
        <section>
          <h2>1. Information We Collect</h2>

          <h3>Account Information</h3>
          <ul>
            <li><strong>Email address</strong> - For account creation and communication</li>
            <li><strong>Name</strong> - To personalize your experience</li>
            <li><strong>Profile picture</strong> - Optional, for account personalization</li>
            <li><strong>Authentication tokens</strong> - To keep you logged in securely</li>
          </ul>

          <h3>Images and Content</h3>
          <ul>
            <li><strong>Uploaded images</strong> - For plushie generation</li>
            <li><strong>Generated plushie designs</strong> - Your created content</li>
            <li><strong>Generation settings</strong> - Your style preferences and customizations</li>
            <li><strong>Gallery items</strong> - Your saved generations and collections</li>
          </ul>

          <h3>Usage Information</h3>
          <ul>
            <li><strong>Service usage patterns</strong> - How you use our features</li>
            <li><strong>Device information</strong> - Browser, OS, and device type</li>
            <li><strong>IP address</strong> - For security and regional compliance</li>
            <li><strong>Performance data</strong> - To improve our service</li>
          </ul>
        </section>

        <section>
          <h2>2. How We Use Your Information</h2>

          <div className="bg-muted/50 p-4 rounded-lg">
            <p className="font-semibold mb-2">Primary Uses:</p>
            <ul>
              <li>✓ Generate plushie designs from your images</li>
              <li>✓ Provide and improve our service</li>
              <li>✓ Communicate with you about your account</li>
              <li>✓ Ensure platform security and prevent abuse</li>
              <li>✓ Comply with legal obligations</li>
            </ul>
          </div>

          <p>We <strong>never</strong> use your personal images for:</p>
          <ul>
            <li>Training our AI models without explicit consent</li>
            <li>Selling to third parties</li>
            <li>Advertising purposes</li>
            <li>Public showcase without permission</li>
          </ul>
        </section>

        <section>
          <h2>3. Data Storage and Security</h2>

          <h3>Storage Duration</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Free Users</Badge>
              <span>Images deleted after 30 days</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Premium Users</Badge>
              <span>Images deleted after 90 days</span>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">Enterprise</Badge>
              <span>Custom retention policies</span>
            </div>
          </div>

          <h3>Security Measures</h3>
          <ul>
            <li><strong>Encryption</strong> - All data encrypted in transit and at rest</li>
            <li><strong>Access controls</strong> - Strict authentication and authorization</li>
            <li><strong>Regular audits</strong> - Third-party security assessments</li>
            <li><strong>Compliance</strong> - GDPR, CCPA, and industry standards</li>
          </ul>
        </section>

        <section>
          <h2>4. Your Rights and Control</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-semibold mb-2">Access</h3>
              <p className="text-sm">View all your personal data and download a copy anytime</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold mb-2">Correction</h3>
              <p className="text-sm">Update or correct inaccurate personal information</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold mb-2">Deletion</h3>
              <p className="text-sm">Delete your account and all associated data</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold mb-2">Portability</h3>
              <p className="text-sm">Export your data in a machine-readable format</p>
            </Card>
          </div>

          <p className="mt-4">
            To exercise these rights, contact us at <a href="mailto:privacy@posh-ai.com" className="text-primary">privacy@posh-ai.com</a>
          </p>
        </section>

        <section>
          <h2>5. Image Processing and AI</h2>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Important Note About AI Processing:</h3>
            <ul className="text-yellow-700 space-y-1">
              <li>• Your images are processed on secure servers in isolated environments</li>
              <li>• Processing is automated and not reviewed by humans unless required for support</li>
              <li>• Generated designs become your property immediately upon creation</li>
              <li>• We do not claim ownership of your uploaded images or generated designs</li>
            </ul>
          </div>
        </section>

        <section>
          <h2>6. Third-Party Services</h2>

          <h3>Service Providers</h3>
          <p>We use trusted third-party services for:</p>
          <ul>
            <li><strong>Cloud infrastructure</strong> - AWS and Google Cloud Platform</li>
            <li><strong>Payment processing</strong> - Stripe and PayPal</li>
            <li><strong>Email delivery</strong> - SendGrid</li>
            <li><strong>Analytics</strong> - Privacy-focused analytics tools</li>
          </ul>

          <p>These providers are contractually bound to protect your data and may only use it for providing services to us.</p>
        </section>

        <section>
          <h2>7. International Data Transfers</h2>

          <p>Your data may be processed and stored in data centers located in:</p>
          <ul>
            <li>United States (primary)</li>
            <li>European Union (for EU users)</li>
            <li>Other regions as needed for service delivery</li>
          </ul>

          <p>We ensure appropriate safeguards are in place for international data transfers, including standard contractual clauses and adherence to GDPR requirements.</p>
        </section>

        <section>
          <h2>8. Children&apos;s Privacy</h2>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">
              <strong>PoshAI is not intended for children under 13.</strong> We do not knowingly collect
              personal information from children under 13. If you believe we have collected such information,
              please contact us immediately.
            </p>
          </div>
        </section>

        <section>
          <h2>9. Changes to This Policy</h2>

          <p>We may update this privacy policy from time to time. We will:</p>
          <ul>
            <li>Notify you of significant changes via email</li>
            <li>Update the &quot;Last updated&quot; date</li>
            <li>Post a notice on our website</li>
            <li>Provide a summary of key changes</li>
          </ul>

          <p>Your continued use of the service after changes constitutes acceptance of the updated policy.</p>
        </section>

        <section>
          <h2>10. Contact Us</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="p-4">
              <h3 className="font-semibold">Privacy Inquiries</h3>
              <p>Email: <a href="mailto:privacy@posh-ai.com" className="text-primary">privacy@posh-ai.com</a></p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold">General Support</h3>
              <p>Email: <a href="mailto:support@posh-ai.com" className="text-primary">support@posh-ai.com</a></p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold">Data Protection Officer</h3>
              <p>Email: <a href="mailto:dpo@posh-ai.com" className="text-primary">dpo@posh-ai.com</a></p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold">Legal Department</h3>
              <p>Email: <a href="mailto:legal@posh-ai.com" className="text-primary">legal@posh-ai.com</a></p>
            </Card>
          </div>
        </section>
      </div>

      {/* Quick Links */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Related Policies</h3>
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <Link href="/terms">Terms of Service</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/cookie-policy">Cookie Policy</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/data-processing">Data Processing Agreement</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/security">Security Overview</Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Footer Note */}
      <div className="text-center text-sm text-muted-foreground border-t pt-6">
        <p>
          This privacy policy is part of our commitment to transparency and user privacy.
          By using PoshAI, you agree to the collection and use of information as described in this policy.
        </p>
      </div>
    </div>
  );
}