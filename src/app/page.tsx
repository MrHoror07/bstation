'use client'

import { useState, useEffect } from 'react'
import { Search, Bell, User, Play, Clock, Eye, ThumbsUp, Menu, X, ChevronDown, Home, TrendingUp, Film, Music, Gamepad2, BookOpen, Heart, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const categories = [
    { id: 'all', name: 'Semua', icon: Home },
    { id: 'trending', name: 'Trending', icon: TrendingUp },
    { id: 'anime', name: 'Anime', icon: Film },
    { id: 'music', name: 'Musik', icon: Music },
    { id: 'gaming', name: 'Gaming', icon: Gamepad2 },
    { id: 'education', name: 'Edukasi', icon: BookOpen },
  ]

  const featuredVideos = [
    {
      id: '1',
      title: 'Tutorial React.js Untuk Pemula',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
      duration: '15:24',
      views: '125K',
      author: 'DevMaster',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      isPremium: false,
      category: 'education'
    },
    {
      id: '2',
      title: 'Top 10 Anime Terbaik 2024',
      thumbnail: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop',
      duration: '22:15',
      views: '2.1M',
      author: 'OtakuHub',
      authorAvatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=40&h=40&fit=crop&crop=face',
      isPremium: true,
      category: 'anime'
    },
    {
      id: '3',
      title: 'Gaming Setup Ultimate 2024',
      thumbnail: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800&h=450&fit=crop',
      duration: '18:42',
      views: '890K',
      author: 'ProGamer',
      authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face',
      isPremium: false,
      category: 'gaming'
    },
    {
      id: '4',
      title: 'Cover Lagu Indonesia Terpopuler',
      thumbnail: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop',
      duration: '4:32',
      views: '3.5M',
      author: 'MusicID',
      authorAvatar: 'https://images.unsplash.com/photo-1580477667785-3d96223c7b0b?w=40&h=40&fit=crop&crop=face',
      isPremium: true,
      category: 'music'
    },
  ]

  const trendingVideos = [
    {
      id: '5',
      title: 'Review Smartphone Terbaru 2024',
      thumbnail: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=225&fit=crop',
      duration: '12:18',
      views: '450K',
      author: 'TechReview',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      isPremium: false,
    },
    {
      id: '6',
      title: 'Resep Masakan Rumahan Sederhana',
      thumbnail: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=225&fit=crop',
      duration: '8:45',
      views: '230K',
      author: 'DapurNusantara',
      authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face',
      isPremium: false,
    },
    {
      id: '7',
      title: 'Travel Vlog: Bali Hidden Gems',
      thumbnail: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=225&fit=crop',
      duration: '25:30',
      views: '1.2M',
      author: 'Wanderlust',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      isPremium: true,
    },
    {
      id: '8',
      title: 'Workout Rutine 30 Hari',
      thumbnail: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=225&fit=crop',
      duration: '15:00',
      views: '680K',
      author: 'FitLife',
      authorAvatar: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=40&h=40&fit=crop&crop=face',
      isPremium: false,
    },
  ]

  const VideoCard = ({ video, size = 'normal' }: { video: any, size?: 'normal' | 'large' }) => (
    <Card className="group cursor-pointer overflow-hidden border-0 shadow-sm hover:shadow-lg transition-all duration-300 bg-transparent" onClick={() => router.push(`/video/${video.id}`)}>
      <div className="relative">
        <div className={`relative overflow-hidden rounded-lg ${size === 'large' ? 'aspect-video' : 'aspect-[16/10]'}`}>
          <img 
            src={video.thumbnail} 
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {video.duration}
          </div>
          {video.isPremium && (
            <div className="absolute top-2 left-2">
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
                <Star className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-white/90 rounded-full p-3 transform scale-0 group-hover:scale-100 transition-transform duration-300">
              <Play className="w-6 h-6 text-gray-900 fill-current" />
            </div>
          </div>
        </div>
      </div>
      <CardContent className="p-3">
        <div className="flex gap-3">
          <Avatar className="w-9 h-9 flex-shrink-0">
            <AvatarImage src={video.authorAvatar} alt={video.author} />
            <AvatarFallback>{video.author?.[0] || 'U'}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-blue-600 transition-colors">
              {video.title}
            </h3>
            <p className="text-xs text-gray-600 mb-1">{video.author}</p>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {video.views}
              </span>
              <span>•</span>
              <span>2 hari yang lalu</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Menu */}
            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64 p-0">
                  <div className="p-4">
                    <h2 className="text-lg font-bold mb-4">Kategori</h2>
                    <div className="space-y-2">
                      {categories.map((category) => {
                        const Icon = category.icon
                        return (
                          <Button
                            key={category.id}
                            variant={selectedCategory === category.id ? "secondary" : "ghost"}
                            className="w-full justify-start"
                            onClick={() => setSelectedCategory(category.id)}
                          >
                            <Icon className="w-4 h-4 mr-2" />
                            {category.name}
                          </Button>
                        )
                      })}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  BStation
                </span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Cari video, channel, atau playlist..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 w-full bg-gray-100 border-0 focus:bg-white focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative">
                    <Avatar className="w-8 h-8">
                      <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={() => router.push('/auth/signin')}>
                    <User className="w-4 h-4 mr-2" />
                    Sign In
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/studio')}>
                    <Heart className="w-4 h-4 mr-2" />
                    Creator Studio
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push('/admin')}>
                    <Star className="w-4 h-4 mr-2" />
                    Admin Panel
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white">
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Streaming Video
                <br />
                <span className="text-yellow-300">Tanpa Batas</span>
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Nikmati ribuan video premium, anime, gaming, dan konten eksklusif lainnya
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                  Mulai Gratis
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  <Star className="w-4 h-4 mr-2" />
                  Upgrade Premium
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-white border-b sticky top-16 z-40">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-6 py-3 overflow-x-auto">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "ghost"}
                    size="sm"
                    className="flex items-center gap-2 whitespace-nowrap"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </Button>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Videos */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Video Unggulan</h2>
              <Button variant="outline" size="sm">
                Lihat Semua
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>

        {/* Trending Videos */}
        <section className="py-8 bg-gray-100">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-red-500" />
                <h2 className="text-2xl font-bold">Sedang Trending</h2>
              </div>
              <Button variant="outline" size="sm">
                Lihat Semua
              </Button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {trendingVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </div>
        </section>

        {/* Premium Section */}
        <section className="py-16 bg-gradient-to-r from-yellow-400 to-orange-500">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <div className="flex justify-center mb-6">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                  <Star className="w-12 h-12" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Upgrade ke Premium
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Nikmati konten eksklusif, tanpa iklan, dan kualitas video hingga 4K
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-2">Tanpa Iklan</h3>
                  <p>Nonton tanpa gangguan iklan</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-2">Kualitas 4K</h3>
                  <p>Streaming video ultra HD</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                  <h3 className="text-xl font-semibold mb-2">Konten Eksklusif</h3>
                  <p>Akses ke video premium</p>
                </div>
              </div>
              <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
                Mulai Berlangganan
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
                <span className="text-xl font-bold">BStation</span>
              </div>
              <p className="text-gray-400">
                Platform streaming video terbaik di Indonesia
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Trending</a></li>
                <li><a href="#" className="hover:text-white">Kategori</a></li>
                <li><a href="#" className="hover:text-white">Premium</a></li>
                <li><a href="#" className="hover:text-white">Creator Studio</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Safety Center</a></li>
                <li><a href="#" className="hover:text-white">Community Guidelines</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white">Copyright</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 BStation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}