
import { Post, User, Group } from './types';

export const CURRENT_USER: User = {
  id: 'me',
  name: 'Desenvolvedor Senior',
  avatar: 'https://picsum.photos/seed/me/200',
  bio: 'Amante de tecnologia e IA.',
  followers: 1240,
  following: 850
};

export const MOCK_USERS: User[] = [
  { id: '1', name: 'Ana Silva', avatar: 'https://picsum.photos/seed/ana/200', followers: 500, following: 200 },
  { id: '2', name: 'Bruno Costa', avatar: 'https://picsum.photos/seed/bruno/200', followers: 300, following: 400 },
  { id: '3', name: 'Carla Souza', avatar: 'https://picsum.photos/seed/carla/200', followers: 1200, following: 100 },
  { id: '4', name: 'Daniel Oliveira', avatar: 'https://picsum.photos/seed/daniel/200', followers: 50, following: 1500 },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: '1',
    userName: 'Ana Silva',
    userAvatar: 'https://picsum.photos/seed/ana/200',
    content: 'Acabei de descobrir as novas funcionalidades do NoteChat! A IA está incrível. 🚀',
    image: 'https://picsum.photos/seed/post1/800/600',
    timestamp: 'Há 2 horas',
    likes: 42,
    shares: 5,
    comments: [
      {
        id: 'c1',
        userId: '2',
        userName: 'Bruno Costa',
        userAvatar: 'https://picsum.photos/seed/bruno/200',
        content: 'Realmente, o editor de imagem com IA é de outro mundo!',
        timestamp: 'Há 1 hora',
        likes: 12,
        replies: []
      }
    ]
  },
  {
    id: 'p2',
    userId: '3',
    userName: 'Carla Souza',
    userAvatar: 'https://picsum.photos/seed/carla/200',
    content: 'O pôr do sol hoje estava maravilhoso. Alguém mais viu?',
    image: 'https://picsum.photos/seed/sunset/800/600',
    timestamp: 'Há 5 horas',
    likes: 128,
    shares: 12,
    comments: []
  }
];

export const MOCK_GROUPS: Group[] = [
  {
    id: 'g1',
    name: 'Desenvolvedores React',
    description: 'Espaço para discutir React e Next.js',
    image: 'https://picsum.photos/seed/react/200',
    adminId: 'me',
    members: ['me', '1', '2'],
    pendingRequests: ['3', '4'],
    isPrivate: true
  },
  {
    id: 'g2',
    name: 'Fotografia Digital',
    description: 'Dicas e truques para fotos incríveis',
    image: 'https://picsum.photos/seed/photo/200',
    adminId: '1',
    members: ['1', 'me'],
    pendingRequests: [],
    isPrivate: false
  }
];
