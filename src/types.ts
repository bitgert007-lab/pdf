export interface UserProfile {
  uid: string;
  email: string | null;
  role: 'user' | 'admin';
}

export interface ToolDefinition {
  id: string;
  name: string;
  description: string;
  icon: string; // We'll map this to a Lucide icon component in the UI
  category: 'PDF' | 'Image';
  color?: string;
}
