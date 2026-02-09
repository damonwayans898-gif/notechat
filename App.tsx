
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Auth } from './components/Auth';
import { PostCard } from './components/PostCard';
import { Assistant } from './components/Assistant';
import { ImageEditor } from './components/ImageEditor';
import { GroupManager } from './components/GroupManager';
import { Dashboard } from './components/Dashboard';
import { MOCK_POSTS, MOCK_USERS } from './constants';
import { Post, User } from './types';
import { Sparkles, Video, Image as ImageIcon, Search, Plus, X } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState('feed');
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [newPostText, setNewPostText] = useState('');

  // Inicialização e Persistência
  useEffect(() => {
    const savedUser = localStorage.getItem('notechat_user');
    const savedPosts = localStorage.getItem('notechat_posts');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      setPosts(MOCK_POSTS);
    }
  }, []);

  // Sincronizar posts com localStorage sempre que mudarem
  useEffect(() => {
    if (posts.length > 0) {
      localStorage.setItem('notechat_posts', JSON.stringify(posts));
    }
  }, [posts]);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('notechat_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('notechat_user');
    setActiveView('feed');
  };

  const handleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const filteredPosts = posts.filter(p =>
    p.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredUsers = MOCK_USERS.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreatePost = (imageUrl?: string) => {
    if (!newPostText.trim() && !imageUrl) return;
    if (!user) return;

    const newPost: Post = {
      id: 'post-' + Date.now(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      content: newPostText,
      image: imageUrl,
      timestamp: 'Agora mesmo',
      likes: 0,
      shares: 0,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setNewPostText('');
    setIsEditorOpen(false);
  };

  // AUTH GUARD: Se não houver usuário, trava no login
  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (searchQuery && activeView === 'feed') {
      return (
        <div className="w-full space-y-8 animate-in fade-in duration-300">
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-black text-gray-900 flex items-center gap-2 text-lg">
                <Search className="w-5 h-5 text-blue-600" /> Resultados para usuários
              </h3>
              <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-red-500">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {filteredUsers.length > 0 ? filteredUsers.map(u => (
                <div key={u.id} className="flex flex-col items-center bg-gray-50 p-5 rounded-2xl border-2 border-transparent hover:border-blue-500 hover:bg-white hover:shadow-lg transition-all cursor-pointer group min-w-[150px]">
                  <img src={u.avatar} className="w-16 h-16 rounded-full border-2 border-blue-200 mb-3 object-cover shadow-sm" />
                  <span className="text-sm font-black text-center text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1">{u.name}</span>
                  <button className="mt-3 text-xs bg-blue-700 text-white px-5 py-2 rounded-full font-black hover:bg-blue-800 active:scale-95 transition-all shadow-sm">Seguir</button>
                </div>
              )) : <p className="text-sm text-gray-600 font-medium italic">Nenhum criador encontrado.</p>}
            </div>
          </div>
          <div className="space-y-6">
            <h3 className="font-black text-xl text-gray-900 border-l-4 border-blue-600 pl-4 uppercase tracking-tight">Posts Encontrados</h3>
            {filteredPosts.length > 0 ? (
              filteredPosts.map(post => <PostCard key={post.id} post={post} onLike={handleLike} currentUser={user} />)
            ) : (
              <div className="bg-white p-16 rounded-3xl border border-dashed border-gray-300 text-center shadow-inner">
                <Search className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-900 font-bold text-lg">Não encontramos publicações para sua busca.</p>
                <button onClick={() => setSearchQuery('')} className="mt-4 text-blue-700 font-black hover:underline">Limpar Filtros</button>
              </div>
            )}
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'groups': return <GroupManager currentUser={user} />;
      case 'dashboard': return <Dashboard />;
      case 'profile': return (
        <div className="w-full bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden animate-in slide-in-from-bottom-6">
          <div className="h-60 bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-800 relative">
            <div className="absolute -bottom-20 left-10">
              <div className="relative inline-block group">
                <img src={user.avatar} className="w-40 h-40 rounded-full border-8 border-white shadow-2xl object-cover transition-transform group-hover:scale-105" />
                <div className="absolute bottom-4 right-4 bg-green-500 w-8 h-8 rounded-full border-4 border-white shadow-lg"></div>
              </div>
            </div>
          </div>
          <div className="pt-24 px-10 pb-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tight">{user.name}</h2>
                <p className="text-blue-800 font-bold text-lg">{user.email || '@desenvolvedor'}</p>
                <div className="bg-blue-50 text-blue-800 p-4 rounded-2xl mt-4 border border-blue-100 italic font-medium max-w-2xl">
                  "{user.bio}"
                </div>
              </div>
              <button className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95">
                <Plus className="w-6 h-6" /> Personalizar Perfil
              </button>
            </div>
            
            <div className="flex gap-16 mt-12 border-t border-gray-100 pt-10">
              <div className="text-center group cursor-pointer">
                <p className="text-4xl font-black text-gray-900 group-hover:text-blue-700 transition-colors">{user.followers}</p>
                <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em]">Seguidores</p>
              </div>
              <div className="text-center group cursor-pointer">
                <p className="text-4xl font-black text-gray-900 group-hover:text-blue-700 transition-colors">{user.following}</p>
                <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em]">Seguindo</p>
              </div>
              <div className="text-center group cursor-pointer">
                <p className="text-4xl font-black text-gray-900 group-hover:text-blue-700 transition-colors">{posts.filter(p => p.userId === user.id).length}</p>
                <p className="text-xs text-gray-500 font-black uppercase tracking-[0.2em]">Criações</p>
              </div>
            </div>
          </div>
        </div>
      );
      default: return (
        <div className="flex flex-col md:flex-row gap-8 w-full animate-in fade-in duration-500">
          <div className="flex-1 space-y-8 max-w-2xl mx-auto w-full">
            {isEditorOpen ? (
              <ImageEditor
                onClose={() => setIsEditorOpen(false)}
                onPost={(img) => handleCreatePost(img)}
              />
            ) : (
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200 space-y-5 hover:shadow-xl transition-all">
                <div className="flex gap-4">
                  <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-blue-100 object-cover shadow-sm" />
                  <textarea
                    placeholder={`E aí, ${user.name.split(' ')[0]}? Compartilhe algo incrível hoje...`}
                    className="flex-1 bg-gray-50 rounded-2xl p-5 text-base font-medium text-gray-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white border-2 border-transparent focus:border-blue-200 transition-all resize-none h-28"
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                  />
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                  <div className="flex gap-2 md:gap-4">
                    <button
                      onClick={() => setIsEditorOpen(true)}
                      className="flex items-center gap-2 px-4 py-2.5 hover:bg-blue-50 rounded-xl text-blue-700 text-sm transition-all group border border-transparent hover:border-blue-200"
                    >
                      <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span className="font-black hidden sm:inline">IA Studio</span>
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2.5 hover:bg-green-50 rounded-xl text-green-700 text-sm transition-all border border-transparent hover:border-green-200">
                      <ImageIcon className="w-5 h-5" />
                      <span className="font-black hidden sm:inline">Imagem</span>
                    </button>
                  </div>
                  <button
                    onClick={() => handleCreatePost()}
                    disabled={!newPostText.trim()}
                    className="bg-blue-700 hover:bg-blue-800 text-white px-10 py-3 rounded-2xl font-black disabled:opacity-50 transition-all shadow-xl shadow-blue-500/30 active:scale-95"
                  >
                    Publicar Agora
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-8">
              {filteredPosts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  currentUser={user}
                  onLike={handleLike}
                />
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="hidden lg:block w-80 space-y-8">
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-200">
              <h3 className="font-black text-gray-900 mb-6 flex items-center justify-between text-lg border-b pb-4">
                Pessoas de Interesse
                <button className="text-blue-700 text-xs font-black hover:underline uppercase tracking-widest">Ver Mais</button>
              </h3>
              <div className="space-y-6">
                {MOCK_USERS.slice(0, 4).map(u => (
                  <div key={u.id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img src={u.avatar} className="w-11 h-11 rounded-full object-cover border-2 border-white group-hover:border-blue-500 transition-all shadow-md" />
                      </div>
                      <div>
                        <p className="text-sm font-black text-gray-900 group-hover:text-blue-700 transition-colors line-clamp-1">{u.name}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{u.followers} seguidores</p>
                      </div>
                    </div>
                    <button className="text-blue-700 text-xs font-black bg-blue-50 hover:bg-blue-700 hover:text-white px-5 py-2 rounded-full transition-all border border-blue-100 shadow-sm">Seguir</button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-900 p-6 rounded-3xl shadow-2xl border border-gray-800 text-white">
              <h3 className="font-black mb-6 flex items-center gap-2 text-lg">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                NoteTrends
              </h3>
              <div className="space-y-6">
                {[
                  { tag: '#NoteChat2025', posts: '22.5k', cat: 'TECNOLOGIA' },
                  { tag: '#GeminiMagic', posts: '15.1k', cat: 'INTELIGÊNCIA ARTIFICIAL' },
                  { tag: '#ReactSocial', posts: '9.4k', cat: 'DEVELOPMENT' },
                  { tag: '#DesignTrends', posts: '5.4k', cat: 'UI/UX' },
                ].map((trend, i) => (
                  <div key={i} className="group cursor-pointer hover:bg-white/5 p-3 -mx-3 rounded-2xl transition-all">
                    <p className="text-[9px] text-blue-400 font-black uppercase tracking-[0.2em] mb-1">{trend.cat}</p>
                    <p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">{trend.tag}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1">{trend.posts} criações</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 text-center text-xs font-black text-gray-400 hover:text-white uppercase tracking-widest transition-colors">Descobrir todas as Tags</button>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <Layout
      user={user}
      onSearch={setSearchQuery}
      onNavigate={setActiveView}
      onLogout={handleLogout}
      activeView={activeView}
    >
      {renderContent()}
      <Assistant />
    </Layout>
  );
};

export default App;
