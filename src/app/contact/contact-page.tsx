"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  MessageCircle,
  Mail,
  Phone,
  Clock,
  Users,
  Zap,
  Shield,
  ExternalLink,
  Send,
  CheckCircle
} from 'lucide-react';

export function ContactPageContent() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: '',
    message: '',
    priority: 'normal'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        category: '',
        message: '',
        priority: 'normal'
      });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const supportOptions = [
    {
      title: "Technical Support",
      description: "Issues with image generation, uploads, or account access",
      icon: <Zap className="h-6 w-6" />,
      color: "bg-blue-100 text-blue-800",
      email: "tech@posh-ai.com",
      responseTime: "2-4 hours"
    },
    {
      title: "Billing & Accounts",
      description: "Subscription questions, payment issues, plan changes",
      icon: <Shield className="h-6 w-6" />,
      color: "bg-green-100 text-green-800",
      email: "billing@posh-ai.com",
      responseTime: "1-2 hours"
    },
    {
      title: "General Inquiries",
      description: "Partnerships, media, and other general questions",
      icon: <MessageCircle className="h-6 w-6" />,
      color: "bg-purple-100 text-purple-800",
      email: "hello@posh-ai.com",
      responseTime: "4-8 hours"
    },
    {
      title: "Enterprise Sales",
      description: "Custom solutions, bulk pricing, and enterprise features",
      icon: <Users className="h-6 w-6" />,
      color: "bg-orange-100 text-orange-800",
      email: "sales@posh-ai.com",
      responseTime: "Same business day"
    }
  ];

  const quickResources = [
    {
      title: "Help Center",
      description: "Browse our comprehensive documentation",
      icon: <MessageCircle className="h-5 w-5" />,
      link: "/docs"
    },
    {
      title: "FAQ",
      description: "Find answers to common questions",
      icon: <MessageCircle className="h-5 w-5" />,
      link: "/faq"
    },
    {
      title: "Community Forum",
      description: "Get help from other users",
      icon: <Users className="h-5 w-5" />,
      link: "https://community.posh-ai.com"
    },
    {
      title: "Status Page",
      description: "Check system status and uptime",
      icon: <Shield className="h-5 w-5" />,
      link: "https://status.posh-ai.com"
    }
  ];

  if (isSubmitted) {
    return (
      <div className="space-y-8">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Contact</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Card className="max-w-2xl mx-auto text-center p-8">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Message Sent!</h1>
          <p className="text-muted-foreground mb-6">
            Thank you for contacting us. We&apos;ve received your message and will get back to you within 24 hours.
          </p>
          <Button asChild>
            <Link href="/">Return to Home</Link>
          </Button>
        </Card>
      </div>
    );
  }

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
              <BreadcrumbPage>Contact Support</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold">How Can We Help?</h1>
          <p className="text-xl text-muted-foreground">
            Get in touch with our support team for assistance with PoshAI
          </p>
        </div>
      </div>

      {/* Support Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {supportOptions.map((option, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${option.color}`}>
                  {option.icon}
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{option.title}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{option.description}</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Email:</span>
                  <a href={`mailto:${option.email}`} className="text-primary hover:underline">
                    {option.email}
                  </a>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">Response Time:</span>
                  <Badge variant="outline">{option.responseTime}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Contact Form and Quick Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we&apos;ll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium mb-2">
                      Category *
                    </label>
                    <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="technical">Technical Support</SelectItem>
                        <SelectItem value="billing">Billing & Accounts</SelectItem>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="bug">Bug Report</SelectItem>
                        <SelectItem value="feature">Feature Request</SelectItem>
                        <SelectItem value="enterprise">Enterprise Sales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label htmlFor="priority" className="block text-sm font-medium mb-2">
                      Priority
                    </label>
                    <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="normal">Normal</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    required
                    placeholder="Brief description of your issue"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    required
                    rows={6}
                    placeholder="Please provide as much detail as possible about your issue or question..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Quick Resources */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {quickResources.map((resource, index) => (
                <Link
                  key={index}
                  href={resource.link}
                  target={resource.link.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className="block p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 bg-primary/10 rounded">
                        {resource.icon}
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{resource.title}</h4>
                        <p className="text-xs text-muted-foreground">{resource.description}</p>
                      </div>
                    </div>
                    <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Support Hours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Email Support</span>
                <Badge variant="outline" className="text-xs">24/7</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Live Chat</span>
                <Badge variant="outline" className="text-xs">Mon-Fri 9am-6pm EST</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Phone Support</span>
                <Badge variant="outline" className="text-xs">Enterprise Only</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Response Time</span>
                <Badge variant="outline" className="text-xs">
                  <Clock className="h-3 w-3 mr-1" />
                  Avg 2-4 hours
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-primary/5 to-primary/10">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">Need Immediate Help?</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Check our status page for any ongoing issues or browse our help center for instant answers.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link href="/docs">Help Center</Link>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <Link href="https://status.posh-ai.com" target="_blank" rel="noopener noreferrer">
                    Status
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="p-6">
          <div className="flex items-start space-x-3">
            <Shield className="h-6 w-6 text-red-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800 mb-2">Emergency Contact</h3>
              <p className="text-red-700 mb-3">
                For urgent security issues, data breaches, or legal matters:
              </p>
              <div className="flex flex-wrap gap-4 text-sm">
                <div>
                  <span className="font-medium">Email:</span>{' '}
                  <a href="mailto:emergency@posh-ai.com" className="text-red-800 underline">
                    emergency@posh-ai.com
                  </a>
                </div>
                <div>
                  <span className="font-medium">Phone:</span>{' '}
                  <a href="tel:1-800-EMERGENCY" className="text-red-800 underline">
                    1-800-EMERGENCY
                  </a>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}