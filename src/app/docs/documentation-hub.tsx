"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  Book,
  FileText,
  Video,
  Download,
  ExternalLink,
  HelpCircle,
  Zap,
  Settings,
  Image,
  Shield,
  Users
} from 'lucide-react';

interface DocSection {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  articles: DocArticle[];
  category: 'getting-started' | 'features' | 'guides' | 'technical' | 'support';
}

interface DocArticle {
  id: string;
  title: string;
  description: string;
  readTime: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  lastUpdated: string;
  featured?: boolean;
}

// Move docSections outside component to prevent re-creation on every render
const docSections: DocSection[] = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      description: 'Learn the basics of PoshAI and start your first plushie generation',
      icon: <Zap className="h-6 w-6" />,
      category: 'getting-started',
      articles: [
        {
          id: 'quick-start',
          title: 'Quick Start Guide',
          description: 'Get up and running with PoshAI in under 5 minutes',
          readTime: '5 min',
          difficulty: 'beginner',
          tags: ['beginner', 'upload', 'basic'],
          lastUpdated: '2024-01-15',
          featured: true
        },
        {
          id: 'first-plushie',
          title: 'Create Your First Plushie',
          description: 'Step-by-step guide to generating your first custom plushie',
          readTime: '8 min',
          difficulty: 'beginner',
          tags: ['tutorial', 'beginner', 'generation'],
          lastUpdated: '2024-01-14'
        },
        {
          id: 'understanding-styles',
          title: 'Understanding Plushie Styles',
          description: 'Learn about different artistic styles available for your plushies',
          readTime: '6 min',
          difficulty: 'beginner',
          tags: ['styles', 'artistic', 'options'],
          lastUpdated: '2024-01-13'
        },
        {
          id: 'account-setup',
          title: 'Account Setup & Profile',
          description: 'Configure your account and manage your profile settings',
          readTime: '4 min',
          difficulty: 'beginner',
          tags: ['account', 'profile', 'settings'],
          lastUpdated: '2024-01-12'
        }
      ]
    },
    {
      id: 'features',
      title: 'Features & Tools',
      description: 'Explore all the powerful features PoshAI has to offer',
      icon: <Settings className="h-6 w-6" />,
      category: 'features',
      articles: [
        {
          id: 'style-selector',
          title: 'Style Selector Guide',
          description: 'Master the art of choosing the perfect style for your plushies',
          readTime: '7 min',
          difficulty: 'intermediate',
          tags: ['styles', 'customization', 'advanced'],
          lastUpdated: '2024-01-16',
          featured: true
        },
        {
          id: 'customization-options',
          title: 'Advanced Customization Options',
          description: 'Fine-tune every aspect of your plushie generation',
          readTime: '10 min',
          difficulty: 'intermediate',
          tags: ['customization', 'advanced', 'settings'],
          lastUpdated: '2024-01-15'
        },
        {
          id: 'batch-processing',
          title: 'Batch Processing & Bulk Operations',
          description: 'Process multiple images at once for maximum efficiency',
          readTime: '6 min',
          difficulty: 'intermediate',
          tags: ['batch', 'efficiency', 'automation'],
          lastUpdated: '2024-01-14'
        },
        {
          id: 'gallery-management',
          title: 'Gallery Management',
          description: 'Organize, sort, and manage your plushie collection',
          readTime: '8 min',
          difficulty: 'beginner',
          tags: ['gallery', 'organization', 'management'],
          lastUpdated: '2024-01-13'
        }
      ]
    },
    {
      id: 'guides',
      title: 'Guides & Tutorials',
      description: 'Comprehensive guides for specific use cases and techniques',
      icon: <Book className="h-6 w-6" />,
      category: 'guides',
      articles: [
        {
          id: 'pet-portraits',
          title: 'Creating Perfect Pet Portraits',
          description: 'Best practices for transforming pet photos into adorable plushies',
          readTime: '12 min',
          difficulty: 'intermediate',
          tags: ['pets', 'portraits', 'best-practices'],
          lastUpdated: '2024-01-16',
          featured: true
        },
        {
          id: 'family-photos',
          title: 'Family Photo to Plushie Transformation',
          description: 'Turn family memories into cuddly creations',
          readTime: '10 min',
          difficulty: 'intermediate',
          tags: ['family', 'memories', 'transformation'],
          lastUpdated: '2024-01-15'
        },
        {
          id: 'image-optimization',
          title: 'Image Optimization Tips',
          description: 'Get the best results by optimizing your input images',
          readTime: '8 min',
          difficulty: 'beginner',
          tags: ['optimization', 'quality', 'tips'],
          lastUpdated: '2024-01-14'
        },
        {
          id: 'troubleshooting',
          title: 'Troubleshooting Common Issues',
          description: 'Solve common problems and improve your generation quality',
          readTime: '15 min',
          difficulty: 'intermediate',
          tags: ['troubleshooting', 'issues', 'solutions'],
          lastUpdated: '2024-01-13'
        }
      ]
    },
    {
      id: 'technical',
      title: 'Technical Documentation',
      description: 'Deep-dive technical information for advanced users',
      icon: <Shield className="h-6 w-6" />,
      category: 'technical',
      articles: [
        {
          id: 'api-reference',
          title: 'API Reference',
          description: 'Complete API documentation for developers',
          readTime: '20 min',
          difficulty: 'advanced',
          tags: ['api', 'developers', 'technical'],
          lastUpdated: '2024-01-16'
        },
        {
          id: 'security-privacy',
          title: 'Security & Privacy',
          description: 'How we protect your data and ensure privacy',
          readTime: '6 min',
          difficulty: 'beginner',
          tags: ['security', 'privacy', 'data-protection'],
          lastUpdated: '2024-01-15'
        },
        {
          id: 'file-formats',
          title: 'Supported File Formats & Specifications',
          description: 'Technical details about supported image formats and requirements',
          readTime: '5 min',
          difficulty: 'intermediate',
          tags: ['formats', 'specifications', 'technical'],
          lastUpdated: '2024-01-14'
        }
      ]
    },
    {
      id: 'support',
      title: 'Help & Support',
      description: 'Get help and connect with our community',
      icon: <HelpCircle className="h-6 w-6" />,
      category: 'support',
      articles: [
        {
          id: 'contact-support',
          title: 'Contact Support',
          description: 'How to reach our support team for personalized help',
          readTime: '3 min',
          difficulty: 'beginner',
          tags: ['support', 'contact', 'help'],
          lastUpdated: '2024-01-16'
        },
        {
          id: 'community-forum',
          title: 'Community Forum',
          description: 'Connect with other users and share your creations',
          readTime: '4 min',
          difficulty: 'beginner',
          tags: ['community', 'forum', 'social'],
          lastUpdated: '2024-01-15'
        },
        {
          id: 'video-tutorials',
          title: 'Video Tutorials',
          description: 'Watch comprehensive video guides for visual learners',
          readTime: '2 min',
          difficulty: 'beginner',
          tags: ['video', 'tutorials', 'visual'],
          lastUpdated: '2024-01-14'
        }
      ]
    }
  ];

export function DocumentationHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allArticles = useMemo(() => {
    return docSections.flatMap(section => section.articles.map(article => ({
      ...article,
      sectionTitle: section.title,
      sectionId: section.id,
      sectionCategory: section.category
    })));
  }, []); // docSections is defined outside component, not needed as dependency

  const filteredSections = useMemo(() => {
    if (selectedCategory === 'all' && !searchQuery) {
      return docSections;
    }

    return docSections.map(section => ({
      ...section,
      articles: section.articles.filter(article => {
        const matchesSearch = !searchQuery ||
          article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesCategory = selectedCategory === 'all' || section.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
    })).filter(section => section.articles.length > 0);
  }, [selectedCategory, searchQuery]); // docSections is defined outside component, not needed as dependency

  const featuredArticles = useMemo(() => {
    return allArticles.filter(article => article.featured);
  }, [allArticles]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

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
              <BreadcrumbPage>Documentation</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Documentation</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about creating amazing plushies with PoshAI
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 text-lg py-3"
          />
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Zap className="h-8 w-8 text-blue-500" />
              <div>
                <h3 className="font-semibold">Quick Start</h3>
                <p className="text-sm text-muted-foreground">Get started in 5 minutes</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Video className="h-8 w-8 text-purple-500" />
              <div>
                <h3 className="font-semibold">Video Tutorials</h3>
                <p className="text-sm text-muted-foreground">Watch & learn</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Download className="h-8 w-8 text-green-500" />
              <div>
                <h3 className="font-semibold">Downloads</h3>
                <p className="text-sm text-muted-foreground">Guides & templates</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Users className="h-8 w-8 text-orange-500" />
              <div>
                <h3 className="font-semibold">Community</h3>
                <p className="text-sm text-muted-foreground">Join the discussion</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Articles */}
      {featuredArticles.length > 0 && !searchQuery && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Featured Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {article.sectionTitle}
                    </Badge>
                    <Badge className={`text-xs ${getDifficultyColor(article.difficulty)}`}>
                      {article.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{article.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{article.readTime}</span>
                    <Button variant="outline" size="sm">
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
          <TabsTrigger value="features">Features</TabsTrigger>
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="technical">Technical</TabsTrigger>
          <TabsTrigger value="support">Support</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="mt-8">
          <div className="space-y-8">
            {filteredSections.map((section) => (
              <div key={section.id} className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {section.icon}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{section.title}</h2>
                    <p className="text-muted-foreground">{section.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {section.articles.map((article) => (
                    <Card key={article.id} className="hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="text-xs">
                            {article.readTime}
                          </Badge>
                          <Badge className={`text-xs ${getDifficultyColor(article.difficulty)}`}>
                            {article.difficulty}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">{article.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {article.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {article.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            Updated {article.lastUpdated}
                          </span>
                          <Button variant="ghost" size="sm" className="p-0 h-auto">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}

            {filteredSections.length === 0 && (
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No articles found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or browse a different category
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}