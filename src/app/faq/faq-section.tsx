"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  Search,
  HelpCircle,
  MessageCircle,
  Mail,
  ExternalLink,
  ThumbsUp,
  ThumbsDown,
  Tag,
  Clock,
  Star
} from 'lucide-react';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  subcategory?: string;
  tags: string[];
  helpful?: number;
  notHelpful?: number;
  lastUpdated: string;
  featured?: boolean;
}

interface FAQCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  itemCount: number;
}

const categories: FAQCategory[] = [
    {
      id: 'getting-started',
      name: 'Getting Started',
      description: 'Basic questions about using PoshAI',
      icon: <HelpCircle className="h-5 w-5" />,
      color: 'bg-blue-100 text-blue-800',
      itemCount: 8
    },
    {
      id: 'account-billing',
      name: 'Account & Billing',
      description: 'Questions about your account and payments',
      icon: <Star className="h-5 w-5" />,
      color: 'bg-green-100 text-green-800',
      itemCount: 6
    },
    {
      id: 'technical',
      name: 'Technical Issues',
      description: 'Troubleshooting and technical support',
      icon: <MessageCircle className="h-5 w-5" />,
      color: 'bg-red-100 text-red-800',
      itemCount: 10
    },
    {
      id: 'features',
      name: 'Features & Tools',
      description: 'Questions about specific features',
      icon: <Tag className="h-5 w-5" />,
      color: 'bg-purple-100 text-purple-800',
      itemCount: 12
    },
    {
      id: 'privacy-security',
      name: 'Privacy & Security',
      description: 'How we protect your data',
      icon: <Mail className="h-5 w-5" />,
      color: 'bg-yellow-100 text-yellow-800',
      itemCount: 5
    }
  ];

const faqItems: FAQItem[] = [
    // Getting Started
    {
      id: 'what-is-posh-ai',
      question: 'What is PoshAI?',
      answer: 'PoshAI is an AI-powered platform that transforms your photos into custom plushie designs. Simply upload an image, choose your preferred style, and our AI will generate a unique plushie design that you can use to create real, custom plush toys.',
      category: 'getting-started',
      tags: ['basics', 'overview'],
      lastUpdated: '2024-01-15',
      featured: true,
      helpful: 245,
      notHelpful: 12
    },
    {
      id: 'how-does-it-work',
      question: 'How does the AI generation process work?',
      answer: 'Our AI analyzes your uploaded image to identify key features, subjects, and visual elements. It then applies artistic styling to transform these elements into a plushie-friendly design while maintaining the essential characteristics that make your image unique.',
      category: 'getting-started',
      tags: ['process', 'AI', 'technology'],
      lastUpdated: '2024-01-14',
      helpful: 189,
      notHelpful: 8
    },
    {
      id: 'first-generation',
      question: 'How do I create my first plushie?',
      answer: 'Creating your first plushie is easy! 1) Sign up for a free account, 2) Upload your image (JPG, PNG, WebP, or GIF), 3) Choose your preferred style and customization options, 4) Click "Generate" and wait for the AI to work its magic, 5) Review and download your design!',
      category: 'getting-started',
      tags: ['tutorial', 'beginner', 'step-by-step'],
      lastUpdated: '2024-01-16',
      featured: true,
      helpful: 312,
      notHelpful: 15
    },

    // Account & Billing
    {
      id: 'pricing-plans',
      question: 'What pricing plans are available?',
      answer: 'We offer three plans: Free (5 generations per month), Pro ($19/month for unlimited generations and premium styles), and Enterprise (custom pricing for businesses with advanced features and priority support). All plans include access to our basic style library.',
      category: 'account-billing',
      tags: ['pricing', 'plans', 'subscription'],
      lastUpdated: '2024-01-15',
      helpful: 156,
      notHelpful: 22
    },
    {
      id: 'payment-methods',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and various international payment methods depending on your location. Enterprise customers can also pay via invoice for annual contracts.',
      category: 'account-billing',
      tags: ['payment', 'billing', 'methods'],
      lastUpdated: '2024-01-13',
      helpful: 89,
      notHelpful: 5
    },

    // Technical Issues
    {
      id: 'upload-failed',
      question: 'My image upload keeps failing. What should I do?',
      answer: 'First, check that your image is under 10MB and in a supported format (JPG, PNG, WebP, GIF). Try compressing the image or using a different browser. If issues persist, contact our support team with details about your browser, file size, and any error messages.',
      category: 'technical',
      tags: ['troubleshooting', 'upload', 'errors'],
      lastUpdated: '2024-01-16',
      featured: true,
      helpful: 178,
      notHelpful: 34
    },
    {
      id: 'generation-taking-long',
      question: 'Why is my generation taking so long?',
      answer: 'Generation time varies based on image complexity and current server load. Simple images typically take 30-60 seconds, while complex ones may take 2-3 minutes. During peak hours, processing may be slower. Premium members get priority processing for faster results.',
      category: 'technical',
      tags: ['performance', 'processing', 'time'],
      lastUpdated: '2024-01-14',
      helpful: 203,
      notHelpful: 18
    },
    {
      id: 'poor-quality-results',
      question: 'How can I improve the quality of my generations?',
      answer: 'For best results: Use high-resolution images (at least 800x800), ensure good lighting and clear subjects, avoid blurry or heavily compressed images, use the style selector to match your image type, and experiment with different customization options.',
      category: 'technical',
      tags: ['quality', 'tips', 'optimization'],
      lastUpdated: '2024-01-15',
      helpful: 267,
      notHelpful: 19
    },

    // Features & Tools
    {
      id: 'style-options',
      question: 'What plushie styles are available?',
      answer: 'We offer six main styles: Cute Anime (large eyes, soft features), Realistic (maintains photo-realistic qualities), Cartoon (playful, animated look), Chibi (exaggerated cute proportions), Minimalist (simple, clean design), and Artistic (creative, interpretive styles).',
      category: 'features',
      tags: ['styles', 'options', 'artistic'],
      lastUpdated: '2024-01-16',
      helpful: 145,
      notHelpful: 7
    },
    {
      id: 'batch-processing',
      question: 'Can I process multiple images at once?',
      answer: 'Yes! Pro and Enterprise members can use our batch processing feature to upload and generate multiple plushies simultaneously. You can select up to 10 images per batch, and our system will process them in parallel for maximum efficiency.',
      category: 'features',
      tags: ['batch', 'efficiency', 'pro-feature'],
      lastUpdated: '2024-01-14',
      featured: true,
      helpful: 98,
      notHelpful: 11
    },
    {
      id: 'download-options',
      question: 'What download formats are available?',
      answer: 'You can download your plushie designs in multiple formats: JPG (standard quality), PNG (with transparency), SVG (scalable vector), and PDF (print-ready). Premium members also get access to higher resolution exports (up to 4K).',
      category: 'features',
      tags: ['download', 'formats', 'export'],
      lastUpdated: '2024-01-13',
      helpful: 167,
      notHelpful: 9
    },

    // Privacy & Security
    {
      id: 'data-privacy',
      question: 'How is my personal data and images protected?',
      answer: 'We take privacy seriously. Your images are encrypted during transmission and storage, processed on secure servers, and automatically deleted after 30 days for free users (90 days for premium). We never sell your data or use your images for training without explicit consent.',
      category: 'privacy-security',
      tags: ['privacy', 'security', 'data-protection'],
      lastUpdated: '2024-01-15',
      helpful: 234,
      notHelpful: 16
    },
    {
      id: 'commercial-use',
      question: 'Can I use generated plushies for commercial purposes?',
      answer: 'Yes, you own the rights to your generated designs. Standard and Premium licenses allow commercial use for up to 1000 units. For larger commercial runs or resale rights, consider our Enterprise plan which includes unlimited commercial licensing.',
      category: 'privacy-security',
      tags: ['commercial', 'licensing', 'rights'],
      lastUpdated: '2024-01-14',
      helpful: 123,
      notHelpful: 28
    }
  ];

export function FAQSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const filteredFAQs = useMemo(() => {
    let filtered = faqItems;

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(item => item.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [selectedCategory, searchQuery]); // faqItems is defined outside component, not needed as dependency

  const handleFeedback = (itemId: string, helpful: boolean) => {
    // In a real app, this would send feedback to the server
    console.log(`Feedback for ${itemId}: ${helpful ? 'helpful' : 'not helpful'}`);
  };

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }
      return newSet;
    });
  };

  const expandedCount = expandedItems.size;
  const totalFAQs = filteredFAQs.length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <Breadcrumb className="justify-center">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>FAQ</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about PoshAI
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search for answers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 text-lg py-3"
          />
        </div>
        {searchQuery && (
          <p className="text-sm text-muted-foreground mt-2 text-center">
            Found {filteredFAQs.length} results for &quot;{searchQuery}&quot;
          </p>
        )}
      </div>

      {/* Quick Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((category) => (
          <Card
            key={category.id}
            className={`cursor-pointer transition-all ${
              selectedCategory === category.id
                ? 'ring-2 ring-primary shadow-md'
                : 'hover:shadow-md'
            }`}
            onClick={() => setSelectedCategory(
              selectedCategory === category.id ? 'all' : category.id
            )}
          >
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${category.color}`}>
                  {category.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm">{category.name}</h3>
                  <p className="text-xs text-muted-foreground">{category.itemCount} items</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Expand/Collapse All */}
      {totalFAQs > 0 && (
        <div className="flex justify-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpandedItems(new Set(filteredFAQs.map(faq => faq.id)))}
          >
            Expand All ({totalFAQs})
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setExpandedItems(new Set())}
          >
            Collapse All
          </Button>
        </div>
      )}

      {/* Featured FAQs */}
      {!searchQuery && selectedCategory === 'all' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center">
            <Star className="h-6 w-6 text-yellow-500 mr-2" />
            Featured Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredFAQs.filter(faq => faq.featured).slice(0, 4).map((faq) => (
              <Card key={faq.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg leading-tight">{faq.question}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-xs">
                      {categories.find(c => c.id === faq.category)?.name}
                    </Badge>
                    {(faq.helpful || 0) > 0 && (
                      <Badge variant="outline" className="text-xs">
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        {faq.helpful || 0}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-3">
                    {faq.answer}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => toggleExpanded(faq.id)}
                  >
                    {expandedItems.has(faq.id) ? 'Show Less' : 'Read More'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Accordion */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">
          {selectedCategory === 'all' ? 'All Questions' : categories.find(c => c.id === selectedCategory)?.name}
        </h2>

        {filteredFAQs.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No questions found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or browse a different category
              </p>
              <Button variant="outline" onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}>
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Accordion type="multiple" value={Array.from(expandedItems)} onValueChange={(values) => setExpandedItems(new Set(values))}>
            {filteredFAQs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left hover:no-underline">
                  <div className="flex items-start justify-between w-full pr-4">
                    <span className="font-semibold">{faq.question}</span>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      {faq.featured && <Star className="h-4 w-4 text-yellow-500" />}
                      {(faq.helpful || 0) > 0 && (
                        <Badge variant="outline" className="text-xs">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          {faq.helpful || 0}
                        </Badge>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-2 border-t">
                      <div className="flex flex-wrap gap-1">
                        {faq.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>Updated {faq.lastUpdated}</span>
                      </div>

                      <div className="flex items-center space-x-2 ml-auto">
                        <span className="text-xs text-muted-foreground">Was this helpful?</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(faq.id, true)}
                          className="p-1 h-auto"
                        >
                          <ThumbsUp className="h-4 w-4 text-green-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(faq.id, false)}
                          className="p-1 h-auto"
                        >
                          <ThumbsDown className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>

      {/* Still Need Help */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10">
        <CardContent className="text-center py-8">
          <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
          <p className="text-muted-foreground mb-6">
            Can&apos;t find the answer you&apos;re looking for? Our support team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild>
              <a href="/contact">Contact Support</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/docs">Browse Documentation</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://discord.gg/poshai" target="_blank" rel="noopener noreferrer">
                Join Community
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}