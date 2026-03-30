import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Search, 
  Film, 
  MessageCircle, 
  Heart, 
  User, 
  LogOut, 
  MoreHorizontal, 
  Bookmark, 
  Send,
  Compass,
  Camera,
  ChevronLeft
} from 'lucide-react';

// --- MOCK DATA ---
const CURRENT_USER = {
  username: 'tapas_basuta',
  name: 'Tapas Basuta',
  avatar: "data:image/svg+xml;charset=utf-8,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23DBDBDB'/%3E%3Cpath d='M50 48.4C58.3 48.4 65 41.7 65 33.4C65 25.1 58.3 18.4 50 18.4C41.7 18.4 35 25.1 35 33.4C35 41.7 41.7 48.4 50 48.4ZM50 55C36.6 55 13 61.7 13 75.1V81.6H87V75.1C87 61.7 63.4 55 50 55Z' fill='white'/%3E%3C/svg%3E",
  bio: 'Living life one frame at a time 📸',
  followers: 67,
  following: 202,
  posts: 0
};

const MOCK_STORIES = [
  { id: 1, username: 'tapas_basuta', avatar: CURRENT_USER.avatar, isUser: true },
  { id: 2, username: 'yuvraj_singh', avatar: 'https://i.pravatar.cc/150?u=yuvraj' },
  { id: 3, username: 'utkarsh.dev', avatar: 'https://i.pravatar.cc/150?u=utkarsh' },
  { id: 4, username: 'rohit_kumar', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 5, username: 'aman_gupta', avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 6, username: 'priya_art', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { id: 7, username: 'neha.bakes', avatar: 'https://i.pravatar.cc/150?u=neha' },
  { id: 8, username: 'arjun_fitness', avatar: 'https://i.pravatar.cc/150?u=arjun' },
];

const MOCK_POSTS = [
  {
    id: 1,
    username: 'yuvraj_singh',
    userAvatar: 'https://i.pravatar.cc/150?u=yuvraj',
    location: 'Manali, Himachal Pradesh',
    image: 'https://picsum.photos/seed/manali1/1000/1000',
    likes: 3421,
    caption: 'Lost in the pine forests of Manali. The peace here is unreal! 🌲✨',
    comments: 124,
    timeAgo: '2 HOURS AGO'
  },
  {
    id: 2,
    username: 'neha.bakes',
    userAvatar: 'https://i.pravatar.cc/150?u=neha',
    location: 'Mumbai, Maharashtra',
    image: 'https://picsum.photos/seed/pavbhaji/1000/1000',
    likes: 892,
    caption: 'Nothing beats authentic street food style snacks in the monsoon. 🌧️🔥',
    comments: 45,
    timeAgo: '5 HOURS AGO'
  },
  {
    id: 3,
    username: 'utkarsh.dev',
    userAvatar: 'https://i.pravatar.cc/150?u=utkarsh',
    location: 'Bangalore, Karnataka',
    image: 'https://picsum.photos/seed/techblore/1000/1000',
    likes: 1205,
    caption: 'Upgraded the workspace today! The new mechanical keyboard sounds like music to my ears. 💻⌨️ #desksetup',
    comments: 89,
    timeAgo: '8 HOURS AGO'
  },
  {
    id: 4,
    username: 'rohit_kumar',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    location: 'Leh Ladakh',
    image: 'https://picsum.photos/seed/ladakh/1000/1000',
    likes: 4532,
    caption: 'Waking up to these mountains never gets old. Crisp air and endless roads. 🏔️🏍️',
    comments: 210,
    timeAgo: '12 HOURS AGO'
  },
  {
    id: 5,
    username: 'priya_art',
    userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    location: 'Jaipur, Rajasthan',
    image: 'https://picsum.photos/seed/jaipurart/1000/1000',
    likes: 2311,
    caption: 'Inspired by the vibrant colors of the Pink City today. Let the colors flow! 🎨🖌️',
    comments: 56,
    timeAgo: '15 HOURS AGO'
  },
  {
    id: 6,
    username: 'aman_gupta',
    userAvatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    location: 'Lodhi Gardens, Delhi',
    image: 'https://picsum.photos/seed/delhidog/1000/1000',
    likes: 8943,
    caption: 'Just a good boy enjoying the winter sun. 🐶☀️ Who wants to play fetch?',
    comments: 432,
    timeAgo: '1 DAY AGO'
  },
  {
    id: 7,
    username: 'rahul_travels',
    userAvatar: 'https://i.pravatar.cc/150?u=rahul',
    location: 'Munnar, Kerala',
    image: 'https://picsum.photos/seed/munnarcoffee/1000/1000',
    likes: 1120,
    caption: 'Morning filter coffee routine. The aroma is exactly what I needed to start the day. ☕💧',
    comments: 34,
    timeAgo: '1 DAY AGO'
  },
  {
    id: 8,
    username: 'vikram_cars',
    userAvatar: 'https://i.pravatar.cc/150?u=vikram',
    location: 'Chandigarh',
    image: 'https://picsum.photos/seed/thar/1000/1000',
    likes: 5621,
    caption: 'Gedi route vibes. Spotted this beauty today! 🚙💨',
    comments: 189,
    timeAgo: '2 DAYS AGO'
  }
];

const SEARCHABLE_USERS = [
  { username: 'yuvraj_singh', name: 'Yuvraj Singh', avatar: 'https://i.pravatar.cc/150?u=yuvraj' },
  { username: 'utkarsh.dev', name: 'Utkarsh Sharma', avatar: 'https://i.pravatar.cc/150?u=utkarsh' },
  { username: 'rohit_kumar', name: 'Rohit Kumar', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { username: 'aman_gupta', name: 'Aman Gupta', avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { username: 'priya_art', name: 'Priya Desai', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  { username: 'neha.bakes', name: 'Neha Kapoor', avatar: 'https://i.pravatar.cc/150?u=neha' },
  { username: 'arjun_fitness', name: 'Arjun Reddy', avatar: 'https://i.pravatar.cc/150?u=arjun' },
  { username: 'rahul_travels', name: 'Rahul Verma', avatar: 'https://i.pravatar.cc/150?u=rahul' },
  { username: 'vikram_cars', name: 'Vikram Patel', avatar: 'https://i.pravatar.cc/150?u=vikram' },
  { username: 'sid_tech', name: 'Siddharth Rao', avatar: 'https://i.pravatar.cc/150?u=sid' }
];

// --- COMPONENTS ---

const LoginPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 border border-gray-300 rounded-sm">
        <div className="text-center">
          <h2 className="text-4xl font-serif tracking-tighter mb-6">Instagram Clone</h2>
          <img 
            src={CURRENT_USER.avatar} 
            alt="Profile" 
            className="w-24 h-24 rounded-full mx-auto mb-4 border-2 border-gray-200 object-cover"
          />
          <h3 className="text-xl font-medium text-gray-900">{CURRENT_USER.name}</h3>
          <p className="text-gray-500 mb-8">@{CURRENT_USER.username}</p>
        </div>
        <button
          onClick={onLogin}
          className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          Log in as {CURRENT_USER.name}
        </button>
        <div className="text-center mt-4">
          <button className="text-sm text-blue-500 hover:text-blue-800 font-semibold">
            Switch Accounts
          </button>
        </div>
      </div>
    </div>
  );
};

const LogoutPage = ({ onConfirm, onCancel }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full max-w-lg mx-auto px-4 py-20">
      <div className="bg-white border border-gray-300 rounded-xl p-8 w-full text-center shadow-sm">
        <LogOut className="w-16 h-16 text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-2">Log Out</h2>
        <p className="text-gray-600 mb-8">
          Are you sure you want to log out of <strong>@{CURRENT_USER.username}</strong>?
        </p>
        <div className="space-y-3">
          <button 
            onClick={onConfirm}
            className="w-full py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
          >
            Yes, Log Out
          </button>
          <button 
            onClick={onCancel}
            className="w-full py-3 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

// --- NEW PAGES ---
const SearchPage = ({ onUserClick }) => {
  const [query, setQuery] = useState('');

  const searchResults = SEARCHABLE_USERS.filter(user => 
    user.username.toLowerCase().includes(query.toLowerCase()) || //for searching username
    user.name.toLowerCase().includes(query.toLowerCase()) // or for searching name
  );

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="relative mb-6 max-w-lg mx-auto md:max-w-full">
         <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
         <input 
           type="text" 
           placeholder="Search users..." 
           value={query}
           onChange={(e) => setQuery(e.target.value)}
           className="w-full bg-gray-200 rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-1 focus:ring-gray-300" 
         />
      </div>
      
      {query.trim() === '' ? (
        /* Default Explore Grid */
        <div className="grid grid-cols-3 gap-1 md:gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-200 relative group cursor-pointer">
              <img src={`https://picsum.photos/seed/search${i}/500/500`} className="w-full h-full object-cover" alt="Search result" />
            </div>
          ))}
        </div>
      ) : (
        /* Search Results List */
        <div className="max-w-lg mx-auto md:max-w-full space-y-2">
          {searchResults.length > 0 ? searchResults.map(user => (
            <div 
              key={user.username} 
              onClick={() => onUserClick(user)}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-gray-200"
            >
               <img src={user.avatar} className="w-14 h-14 rounded-full object-cover" alt={user.username} />
               <div className="flex-1">
                 <p className="font-semibold text-sm">{user.username}</p>
                 <p className="text-sm text-gray-500">{user.name}</p>
               </div>
            </div>
          )) : (
            <div className="text-center text-gray-500 mt-10">No users found for "{query}"</div>
          )}
        </div>
      )}
    </div>
  );
};

const MessagesPage = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messageInput, setMessageInput] = useState('');
  const [chatHistories, setChatHistories] = useState({});

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedUser) return;
    
    const newMessage = { text: messageInput, isMe: true };
    setChatHistories(prev => ({
      ...prev,
      [selectedUser.username]: [...(prev[selectedUser.username] || []), newMessage]
    }));
    setMessageInput('');
  };

  const handleStartMessage = () => {
    // Select the first user in the list to start messaging
    setSelectedUser(MOCK_STORIES[1]);
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] md:h-full bg-white relative">
      {/* Sidebar - Users List */}
      <div className={`${selectedUser ? 'hidden sm:block' : 'block'} w-full sm:w-1/3 md:max-w-[350px] border-r border-gray-200 overflow-y-auto`}>
        <div className="p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold">{CURRENT_USER.username}</h2>
        </div>
        <div className="p-2">
          {MOCK_STORIES.slice(1).map(story => (
            <div 
              key={story.id} 
              onClick={() => setSelectedUser(story)}
              className={`flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors ${selectedUser?.username === story.username ? 'bg-gray-100' : ''}`}
            >
              <img src={story.avatar} className="w-14 h-14 rounded-full object-cover" alt={story.username} />
              <div>
                <p className={`text-sm ${selectedUser?.username === story.username ? 'font-bold' : 'font-semibold'}`}>
                  {story.username}
                </p>
                <p className="text-xs text-gray-500">Active {Math.floor(Math.random() * 12) + 1}h ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={`${!selectedUser ? 'hidden sm:flex' : 'flex'} flex-1 flex-col h-full bg-white`}>
        {!selectedUser ? (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-24 h-24 border-2 border-black rounded-full flex items-center justify-center mb-4">
              <MessageCircle className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-semibold mb-2">Your Messages</h2>
            <p className="text-gray-500 mb-6">Send private photos and messages to a friend or group.</p>
            <button 
              onClick={handleStartMessage}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
            >
              Send Message
            </button>
          </div>
        ) : (
          /* Active Chat */
          <div className="flex flex-col h-full">
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-gray-200">
              <button 
                className="sm:hidden p-1 mr-2 text-gray-900"
                onClick={() => setSelectedUser(null)}
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <img src={selectedUser.avatar} className="w-10 h-10 rounded-full object-cover" alt={selectedUser.username} />
              <div>
                <p className="font-semibold text-sm">{selectedUser.username}</p>
                <p className="text-xs text-gray-500">Active now</p>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
              <div className="flex flex-col items-center justify-center text-center mt-8 mb-10">
                <img src={selectedUser.avatar} className="w-24 h-24 rounded-full object-cover mb-4" alt={selectedUser.username} />
                <h3 className="text-xl font-semibold">{selectedUser.name || selectedUser.username}</h3>
                <p className="text-gray-500 text-sm mt-1">Instagram</p>
                <button className="mt-4 px-4 py-1.5 bg-gray-100 hover:bg-gray-200 font-semibold rounded-lg text-sm transition-colors">
                  View Profile
                </button>
              </div>

              {(chatHistories[selectedUser.username] || []).map((msg, idx) => (
                <div key={idx} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`px-4 py-2.5 max-w-[75%] rounded-2xl text-sm ${msg.isMe ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex items-center gap-3 border border-gray-300 rounded-full px-4 py-2 hover:border-gray-400 focus-within:border-gray-400">
                <input 
                  type="text" 
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Message..." 
                  className="flex-1 bg-transparent outline-none text-sm"
                />
                {messageInput.trim() && (
                  <button type="submit" className="text-blue-500 font-semibold text-sm hover:text-blue-700">
                    Send
                  </button>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const NotificationsPage = () => (
  <div className="max-w-2xl mx-auto p-4 md:p-8">
    <h2 className="text-2xl font-bold mb-6 mt-2">Notifications</h2>
    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900 mb-4">This Month</h3>
      {MOCK_STORIES.slice(1, 7).map((story, i) => (
        <div key={story.id} className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img src={story.avatar} className="w-11 h-11 rounded-full object-cover cursor-pointer" alt={story.username} />
            <p className="text-sm">
              <span className="font-semibold cursor-pointer">{story.username}</span> {i % 2 === 0 ? 'liked your photo.' : 'started following you.'} <span className="text-gray-500 text-xs">{(i+1)*2}d</span>
            </p>
          </div>
          {i % 2 === 0 ? (
             <img src={`https://picsum.photos/seed/notif${i}/100/100`} className="w-11 h-11 object-cover cursor-pointer" alt="Post thumbnail" />
          ) : (
             <button className="bg-gray-100 hover:bg-gray-200 px-4 py-1.5 rounded-lg font-semibold text-sm transition-colors">Following</button>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ProfilePage = ({ user }) => {
  const isCurrentUser = !user || user.username === CURRENT_USER.username;
  const displayUser = isCurrentUser ? CURRENT_USER : user;
  
  const [isFollowing, setIsFollowing] = useState(false);
  const [uploadedPosts, setUploadedPosts] = useState([]);

  // Reset follow state if viewing a different user's profile
  useEffect(() => {
    setIsFollowing(false);
  }, [displayUser.username]);
  
  const baseUserPosts = MOCK_POSTS.filter(p => p.username === displayUser.username);
  const userPosts = isCurrentUser ? [...uploadedPosts, ...baseUserPosts] : baseUserPosts;

  const posts = displayUser.posts ?? userPosts.length;
  
  // Use a stable fake number based on username length to avoid random jumps on state changes
  const baseFollowers = displayUser.followers ?? (displayUser.username.length * 42 + 100);
  const followers = isFollowing && !isCurrentUser ? baseFollowers + 1 : baseFollowers;
  
  const following = displayUser.following ?? (displayUser.username.length * 15 + 50);
  const bio = displayUser.bio || `Welcome to ${displayUser.name}'s profile! ✨`;

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newPost = {
        id: Date.now(),
        image: URL.createObjectURL(file),
        likes: 0,
        comments: 0
      };
      setUploadedPosts(prev => [newPost, ...prev]);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-gray-200 pb-10">
        <div className="flex-shrink-0">
          <img 
            src={displayUser.avatar} 
            alt={displayUser.username} 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border border-gray-200 p-1"
          />
        </div>
        <div className="flex-col flex-grow">
          <div className="flex flex-col md:flex-row items-center gap-4 mb-4 md:mb-6">
            <h1 className="text-xl font-medium text-gray-900">{displayUser.username}</h1>
            <div className="flex gap-2">
              {isCurrentUser ? (
                <>
                  <button className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 font-semibold rounded-lg text-sm transition-colors">
                    Edit profile
                  </button>
                  <button className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 font-semibold rounded-lg text-sm transition-colors">
                    View archive
                  </button>
                </>
              ) : (
                <>
                  <button 
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`px-6 py-1.5 font-semibold rounded-lg text-sm transition-colors ${
                      isFollowing 
                        ? 'bg-gray-100 text-gray-900 hover:bg-gray-200' 
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  <button className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 font-semibold rounded-lg text-sm transition-colors">
                    Message
                  </button>
                </>
              )}
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 mb-4">
            <span><strong className="font-semibold text-gray-900">{posts}</strong> posts</span>
            <span><strong className="font-semibold text-gray-900">{followers}</strong> followers</span>
            <span><strong className="font-semibold text-gray-900">{following}</strong> following</span>
          </div>

          <div className="text-center md:text-left">
            <h2 className="font-semibold text-gray-900">{displayUser.name}</h2>
            <p className="whitespace-pre-line text-gray-800 mt-1">{bio}</p>
          </div>
        </div>
      </div>

      {/* Upload Section (Only for Current User) */}
      {isCurrentUser && (
        <div className="flex justify-center py-6 border-b border-gray-200">
          <label className="cursor-pointer flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors">
            <Camera className="w-5 h-5" />
            Upload New Post
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              onChange={handleFileUpload}
            />
          </label>
        </div>
      )}

      {/* Mobile Stats */}
      <div className="flex md:hidden justify-around py-4 border-b border-gray-200 text-sm">
        <div className="flex flex-col items-center">
          <strong className="font-semibold text-gray-900">{posts}</strong>
          <span className="text-gray-500">posts</span>
        </div>
        <div className="flex flex-col items-center">
          <strong className="font-semibold text-gray-900">{followers}</strong>
          <span className="text-gray-500">followers</span>
        </div>
        <div className="flex flex-col items-center">
          <strong className="font-semibold text-gray-900">{following}</strong>
          <span className="text-gray-500">following</span>
        </div>
      </div>

      {/* Grid Empty State or Posts */}
      {userPosts.length > 0 ? (
        <div className="grid grid-cols-3 gap-1 md:gap-4 mt-4 md:mt-8">
          {userPosts.map(post => (
            <div key={post.id} className="aspect-square bg-gray-200 relative group cursor-pointer">
              <img src={post.image} className="w-full h-full object-cover" alt="Post" />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 text-white gap-4">
                <div className="flex items-center gap-1 font-semibold">
                  <Heart className="w-5 h-5 fill-white" /> {post.likes}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-12 py-16 border-t border-gray-200">
          <div className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center mb-6">
            <Camera className="w-10 h-10 stroke-[1.5]" />
          </div>
          <h2 className="text-3xl font-bold mb-4">No Posts Yet</h2>
        </div>
      )}
    </div>
  );
};

const Post = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [saved, setSaved] = useState(false);
  const [commentsList, setCommentsList] = useState([]);
  const [commentInput, setCommentInput] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleLike = () => {
    if (liked) {
      setLikesCount(prev => prev - 1);
      setLiked(false);
    } else {
      setLikesCount(prev => prev + 1);
      setLiked(true);
    }
  };

  const handleSave = () => setSaved(!saved);

  const handleShare = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setCommentsList([...commentsList, { username: CURRENT_USER.username, text: commentInput }]);
    setCommentInput('');
  };

  return (
    <div className="bg-white border-b sm:border border-gray-200 sm:rounded-lg mb-6 max-w-lg mx-auto relative">
      {/* Share Toast */}
      {showToast && (
        <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black bg-opacity-80 text-white px-4 py-2 rounded-lg z-10 transition-opacity text-sm font-semibold pointer-events-none">
          Shared!
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-fuchsia-600">
            <img 
              src={post.userAvatar} 
              alt={post.username} 
              className="w-full h-full rounded-full border-2 border-white object-cover cursor-pointer" 
            />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900 cursor-pointer hover:text-gray-500">{post.username}</p>
            {post.location && <p className="text-xs text-gray-500">{post.location}</p>}
          </div>
        </div>
        <button className="text-gray-900 hover:text-gray-500">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Image */}
      <div className="bg-gray-100 aspect-square w-full relative">
        <img 
          src={post.image} 
          alt="Post content" 
          className="w-full h-full object-cover"
          onDoubleClick={handleLike}
        />
      </div>

      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className={`hover:opacity-50 transition-opacity ${liked ? 'text-red-500' : 'text-gray-900'}`}>
              <Heart className={`w-6 h-6 ${liked ? 'fill-current' : ''}`} />
            </button>
            <button onClick={() => document.getElementById(`comment-input-${post.id}`)?.focus()} className="text-gray-900 hover:opacity-50 transition-opacity">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button onClick={handleShare} className="text-gray-900 hover:opacity-50 transition-opacity">
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button onClick={handleSave} className={`hover:opacity-50 transition-opacity ${saved ? 'text-black' : 'text-gray-900'}`}>
            <Bookmark className={`w-6 h-6 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Likes */}
        <p className="font-semibold text-sm text-gray-900 mb-1 cursor-pointer">
          {likesCount.toLocaleString()} likes
        </p>

        {/* Caption */}
        <p className="text-sm text-gray-900 mb-1">
          <span className="font-semibold mr-2 cursor-pointer">{post.username}</span>
          {post.caption}
        </p>

        {/* Comments */}
        <p className="text-sm text-gray-500 cursor-pointer mb-2">
          View all {post.comments + commentsList.length} comments
        </p>

        {/* Render New Comments */}
        {commentsList.map((c, i) => (
          <p key={i} className="text-sm text-gray-900 mb-1">
            <span className="font-semibold mr-2 cursor-pointer">{c.username}</span>
            {c.text}
          </p>
        ))}

        {/* Add comment */}
        <form onSubmit={handleAddComment} className="flex items-center justify-between border-t border-gray-100 pt-3 mt-2">
          <input 
            id={`comment-input-${post.id}`}
            type="text" 
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            placeholder="Add a comment..." 
            className="w-full text-sm outline-none placeholder-gray-500 bg-transparent"
          />
          <button 
            type="submit"
            disabled={!commentInput.trim()}
            className="text-blue-500 font-semibold text-sm hover:text-blue-700 disabled:opacity-50 transition-opacity"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

const HomeFeed = () => {
  return (
    <div className="max-w-2xl mx-auto pt-4 sm:pt-8 pb-20">
      {/* Stories */}
      <div 
        className="bg-white sm:border border-gray-200 sm:rounded-lg p-4 mb-6 flex gap-4 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
      >
        {MOCK_STORIES.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-1 cursor-pointer min-w-[72px]">
            <div className={`w-16 h-16 rounded-full p-[2px] ${story.isUser ? 'border border-gray-300' : 'bg-gradient-to-tr from-yellow-400 to-fuchsia-600'}`}>
              <img 
                src={story.avatar} 
                alt={story.username} 
                className="w-full h-full rounded-full border-2 border-white object-cover" 
              />
            </div>
            <span className="text-xs truncate w-16 text-center text-gray-700">
              {story.isUser ? 'Your story' : story.username}
            </span>
          </div>
        ))}
      </div>

      {/* Posts */}
      <div className="flex flex-col">
        {MOCK_POSTS.map(post => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [viewedProfile, setViewedProfile] = useState(null);

  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeFeed />;
      case 'search':
        return <SearchPage onUserClick={(user) => {
          setViewedProfile(user);
          setActiveTab('profile');
        }} />;
      case 'messages':
        return <MessagesPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'profile':
        return <ProfilePage user={viewedProfile} />;
      case 'logout':
        return (
          <LogoutPage 
            onConfirm={() => {
              setIsLoggedIn(false);
              setActiveTab('home');
              setViewedProfile(null);
            }} 
            onCancel={() => setActiveTab('home')} 
          />
        );
      default:
        return (
          <div className="flex h-full items-center justify-center text-gray-500">
            <p className="text-xl">This page is under construction</p>
          </div>
        );
    }
  };

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'messages', icon: MessageCircle, label: 'Messages' },
    { id: 'notifications', icon: Heart, label: 'Notifications' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-64 h-full border-r border-gray-200 bg-white p-4 fixed left-0 top-0 z-10">
        <div className="py-6 px-2 mb-4">
          <h1 className="text-2xl font-serif tracking-tighter cursor-pointer" onClick={() => { setActiveTab('home'); setViewedProfile(null); }}>
            Instagram Clone
          </h1>
        </div>
        
        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setActiveTab(item.id); setViewedProfile(null); }}
                className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-gray-100 ${isActive ? 'font-bold' : ''}`}
              >
                <Icon className={`w-6 h-6 ${isActive ? 'stroke-2' : 'stroke-[1.5]'}`} />
                <span className="text-md">{item.label}</span>
              </button>
            );
          })}
          
          <button
            onClick={() => { setActiveTab('profile'); setViewedProfile(null); }}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-gray-100 ${activeTab === 'profile' && !viewedProfile ? 'font-bold' : ''}`}
          >
            <img src={CURRENT_USER.avatar} alt="Profile" className="w-6 h-6 rounded-full object-cover" />
            <span className="text-md">Profile</span>
          </button>
        </nav>

        <div className="mt-auto">
          <button
            onClick={() => { setActiveTab('logout'); setViewedProfile(null); }}
            className={`w-full flex items-center gap-4 p-3 rounded-lg transition-colors hover:bg-red-50 text-red-500 ${activeTab === 'logout' ? 'font-bold bg-red-50' : ''}`}
          >
            <LogOut className="w-6 h-6" />
            <span className="text-md">Log out</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 h-full overflow-y-auto bg-gray-50">
        {/* Mobile Header (Only visible on Home) */}
        {activeTab === 'home' && (
          <div className="md:hidden flex items-center justify-between px-4 h-14 bg-white border-b border-gray-200 sticky top-0 z-10">
            <h1 className="text-xl font-serif tracking-tighter">Instagram Clone</h1>
            <div className="flex items-center gap-4">
              <Heart className="w-6 h-6" />
              <MessageCircle className="w-6 h-6" />
            </div>
          </div>
        )}
        
        {renderContent()}
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-12 bg-white border-t border-gray-200 flex justify-around items-center px-2 z-20">
        <button onClick={() => { setActiveTab('home'); setViewedProfile(null); }} className="p-2">
          <Home className={`w-6 h-6 ${activeTab === 'home' ? 'stroke-2' : 'stroke-[1.5]'}`} />
        </button>
        <button onClick={() => { setActiveTab('search'); setViewedProfile(null); }} className="p-2">
          <Search className={`w-6 h-6 ${activeTab === 'search' ? 'stroke-2' : 'stroke-[1.5]'}`} />
        </button>
        <button onClick={() => { setActiveTab('logout'); setViewedProfile(null); }} className="p-2 text-red-500">
          <LogOut className={`w-6 h-6 ${activeTab === 'logout' ? 'stroke-2' : 'stroke-[1.5]'}`} />
        </button>
        <button onClick={() => { setActiveTab('profile'); setViewedProfile(null); }} className="p-2">
          <img 
            src={CURRENT_USER.avatar} 
            alt="Profile" 
            className={`w-6 h-6 rounded-full object-cover ${activeTab === 'profile' && !viewedProfile ? 'border-2 border-black' : ''}`} 
          />
        </button>
      </div>
    </div>
  );
}