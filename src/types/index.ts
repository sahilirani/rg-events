
export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  type: 'traditional' | 'effects';
}

export interface MediaItem {
  id: number;
  categoryId: number;
  type: 'photo' | 'video';
  url: string;
  thumbnailUrl?: string;
  title: string;
  caption: string;
  eventDate?: string;
  uploadedAt: string;
}

export interface Enquiry {
  id: number;
  customerName: string;
  mobileNumber: string;
  email: string;
  eventType: string;
  eventDate: string;
  eventLocation: string;
  expectedBudget: string;
  additionalRequirements: string;
  status: 'new' | 'contacted' | 'confirmed' | 'completed';
  createdAt: string;
}

export interface Testimonial {
  id: number;
  customerName: string;
  feedback: string;
  rating: number;
  photoUrl?: string;
  isActive: boolean;
  createdAt: string;
}
