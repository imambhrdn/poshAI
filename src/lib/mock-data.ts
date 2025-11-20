import { PlushieGeneration, PlushieStyle, GenerationStatus } from '@/types/plushie';

// Mock image URLs using placeholder services
const getMockImageUrl = (seed: string, type: 'original' | 'plushie' = 'original') => {
  const size = type === 'original' ? '400' : '400';
  return `https://picsum.photos/${seed}/${size}/${size}`;
};

const sampleFileNames = [
  'family-portrait.jpg',
  'pet-dog.png',
  'wedding-photo.jpg',
  'baby-picture.jpeg',
  'graduation-photo.png',
  'christmas-family.jpg',
  'birthday-celebration.jpeg',
  'vacation-photo.png',
  'pet-cat.jpg',
  'anniversary-photo.jpeg',
  'kids-playing.png',
  'newborn-baby.jpg',
  'family-reunion.jpeg',
  'pet-rabbit.png',
  'golden-retriever.jpg',
  'siamese-cat.jpeg',
  'family-gathering.png',
  'wedding-couple.jpg',
  'children-siblings.jpeg',
  'beloved-pet.png'
];

const mockDescriptions = [
  'Perfect family moment captured',
  'Our beloved pet companion',
  'Special day celebration',
  'Precious memory preserved',
  'Adorable transformation ready',
  'Cherished moment in plush form',
  'Loved one immortalized as plushie',
  'Favorite pet recreated perfectly'
];

const generateMockGeneration = (index: number, userId: string): PlushieGeneration => {
  const id = `mock-generation-${index}`;
  const fileName = sampleFileNames[index % sampleFileNames.length];
  const status: GenerationStatus = [
    'completed',
    'completed',
    'completed',
    'processing',
    'generating',
    'uploading',
    'failed',
    'cancelled'
  ][index % 8] as GenerationStatus;

  const style: PlushieStyle = [
    'cute-anime',
    'realistic',
    'cartoon',
    'chibi',
    'minimalist',
    'artistic'
  ][index % 6] as PlushieStyle;

  const createdAt = new Date(Date.now() - (index * 1000 * 60 * 60 * 3)); // 3 hours apart
  const processingTime = status === 'completed' ? Math.floor(Math.random() * 120) + 30 : undefined;
  const completedAt = status === 'completed' ? new Date(createdAt.getTime() + (processingTime || 0) * 1000) : undefined;

  const fileSize = Math.floor(Math.random() * 5000000) + 500000; // 500KB - 5.5MB
  const width = Math.floor(Math.random() * 2000) + 800;
  const height = Math.floor(Math.random() * 2000) + 800;

  return {
    id,
    userId,
    originalImageUrl: getMockImageUrl(`original-${index}`, 'original'),
    plushieImageUrl: status === 'completed' ? getMockImageUrl(`plushie-${index}`, 'plushie') : undefined,
    status,
    style,
    settings: {
      size: ['small', 'medium', 'large', 'extra-large'][Math.floor(Math.random() * 4)] as any,
      colors: ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD'].slice(0, Math.floor(Math.random() * 3) + 1),
      details: ['simple', 'detailed', 'ultra-detailed'][Math.floor(Math.random() * 3)] as any,
      customization: {
        addAccessories: Math.random() > 0.5,
        clothingStyle: ['casual', 'formal', 'traditional', 'fantasy', 'sportswear', 'none'][Math.floor(Math.random() * 6)] as any,
        backgroundRemoval: Math.random() > 0.3,
        qualityLevel: ['standard', 'premium', 'ultra'][Math.floor(Math.random() * 3)] as any
      }
    },
    metadata: {
      originalFileName: fileName,
      fileSize,
      dimensions: {
        width,
        height
      },
      processingTime,
      generationId: `gen_${Date.now()}_${index}`
    },
    createdAt,
    updatedAt: status === 'processing' || status === 'generating'
      ? new Date(Date.now() - Math.random() * 1000 * 60 * 30) // Updated within last 30 mins
      : createdAt,
    completedAt
  };
};

// Generate mock data for different users
export const generateMockGenerations = (count: number, userId: string = 'mock-user-1'): PlushieGeneration[] => {
  return Array.from({ length: count }, (_, index) => generateMockGeneration(index, userId));
};

// Pre-generated mock data sets
export const mockGenerations = {
  // Demo user with varied generations
  demoUser: generateMockGenerations(15, 'demo-user'),

  // New user with few generations
  newUser: generateMockGenerations(3, 'new-user'),

  // Power user with many generations
  powerUser: generateMockGenerations(50, 'power-user'),

  // User with only failed/processing items
  processingUser: Array.from({ length: 8 }, (_, index) => {
    const gen = generateMockGeneration(index, 'processing-user');
    gen.status = ['processing', 'generating', 'uploading', 'failed'][index % 4] as GenerationStatus;
    gen.plushieImageUrl = undefined;
    return gen;
  }),

  // User with only completed items
  completedUser: Array.from({ length: 12 }, (_, index) => {
    const gen = generateMockGeneration(index, 'completed-user');
    gen.status = 'completed';
    gen.completedAt = new Date(gen.createdAt.getTime() + Math.floor(Math.random() * 1000 * 60 * 60 * 24));
    return gen;
  })
};

// Mock API responses
export const mockApiResponse = {
  generations: mockGenerations.demoUser,
  total: mockGenerations.demoUser.length,
  page: 1,
  limit: 20,
  hasMore: false
};

// Mock statistics data
export const mockStatistics = {
  totalGenerations: mockGenerations.demoUser.length,
  completedGenerations: mockGenerations.demoUser.filter(g => g.status === 'completed').length,
  processingGenerations: mockGenerations.demoUser.filter(g => ['processing', 'generating'].includes(g.status)).length,
  failedGenerations: mockGenerations.demoUser.filter(g => g.status === 'failed').length,
  totalFileSize: mockGenerations.demoUser.reduce((sum, g) => sum + g.metadata.fileSize, 0),
  averageProcessingTime: mockGenerations.demoUser
    .filter(g => g.metadata.processingTime)
    .reduce((sum, g) => sum + (g.metadata.processingTime || 0), 0) /
    mockGenerations.demoUser.filter(g => g.metadata.processingTime).length,
  mostUsedStyle: 'cute-anime', // Would be calculated from real data
  oldestGeneration: mockGenerations.demoUser[mockGenerations.demoUser.length - 1]?.createdAt,
  newestGeneration: mockGenerations.demoUser[0]?.createdAt
};

// Gallery-specific mock data with different scenarios
export const mockGalleryData = {
  // Empty gallery state
  empty: [],

  // Loading state (mixed processing items)
  loading: Array.from({ length: 6 }, (_, index) => {
    const gen = generateMockGeneration(index, 'loading-user');
    gen.status = ['processing', 'generating', 'uploading'][index % 3] as GenerationStatus;
    gen.plushieImageUrl = undefined;
    return gen;
  }),

  // Mixed states for comprehensive testing
  mixed: [
    // Completed items
    ...Array.from({ length: 8 }, (_, index) => {
      const gen = generateMockGeneration(index, 'mixed-user');
      gen.status = 'completed';
      return gen;
    }),
    // Processing items
    ...Array.from({ length: 3 }, (_, index) => {
      const gen = generateMockGeneration(index + 8, 'mixed-user');
      gen.status = ['processing', 'generating'][index % 2] as GenerationStatus;
      gen.plushieImageUrl = undefined;
      return gen;
    }),
    // Failed items
    ...Array.from({ length: 2 }, (_, index) => {
      const gen = generateMockGeneration(index + 11, 'mixed-user');
      gen.status = 'failed';
      gen.plushieImageUrl = undefined;
      return gen;
    })
  ]
};

// Helper function to get random generations from mock data
export const getRandomGenerations = (count: number, userId?: string): PlushieGeneration[] => {
  const allGenerations = Object.values(mockGenerations).flat();
  const shuffled = [...allGenerations].sort(() => Math.random() - 0.5);

  let filtered = shuffled;
  if (userId) {
    filtered = shuffled.filter(g => g.userId === userId);
  }

  return filtered.slice(0, count);
};

// Helper function to filter generations by status
export const getGenerationsByStatus = (status: GenerationStatus, userId?: string): PlushieGeneration[] => {
  const allGenerations = Object.values(mockGenerations).flat();
  let filtered = allGenerations.filter(g => g.status === status);

  if (userId) {
    filtered = filtered.filter(g => g.userId === userId);
  }

  return filtered;
};

// Helper function to get generations by style
export const getGenerationsByStyle = (style: PlushieStyle, userId?: string): PlushieGeneration[] => {
  const allGenerations = Object.values(mockGenerations).flat();
  let filtered = allGenerations.filter(g => g.style === style);

  if (userId) {
    filtered = filtered.filter(g => g.userId === userId);
  }

  return filtered;
};

// Export default mock data for easy import
export default mockGenerations.demoUser;