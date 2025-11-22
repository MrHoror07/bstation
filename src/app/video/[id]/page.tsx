'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Textarea } from '@/components/ui/textarea'
import { 
  ThumbsUp, 
  ThumbsDown, 
  Share2, 
  Download, 
  Eye, 
  Clock, 
  Calendar,
  Star,
  Heart,
  MessageCircle,
  Flag,
  Plus,
  Check
} from 'lucide-react'
import VideoPlayer from '@/components/video-player'

export default function VideoPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const [video, setVideo] = useState<any>(null)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState('')
  const [isLiked, setIsLiked] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [likeCount, setLikeCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching video data
    const fetchVideo = async () => {
      setIsLoading(true)
      // Mock data - in production, fetch from API
      const mockVideo = {
        id: params.id,
        title: 'Tutorial React.js Untuk Pemula - Lengkap Dari Nol',
        description: 'Video tutorial lengkap belajar React.js untuk pemula. Dalam video ini kita akan membahas dasar-dasar React.js mulai dari konsep component, state, props, hingga membuat aplikasi sederhana. Perfect untuk yang baru mulai belajar React!',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1280&h=720&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        duration: '15:24',
        views: 125000,
        likes: 8500,
        createdAt: '2024-01-15',
        isPremium: false,
        author: {
          id: '1',
          name: 'DevMaster',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
          subscribers: 45000,
          verified: true
        },
        category: {
          id: '1',
          name: 'Programming',
          slug: 'programming'
        },
        tags: ['React', 'JavaScript', 'Tutorial', 'Web Development'],
        relatedVideos: [
          {
            id: '2',
            title: 'Advanced React Hooks Tutorial',
            thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=225&fit=crop',
            duration: '12:30',
            views: '89K',
            author: 'DevMaster',
            authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
          },
          {
            id: '3',
            title: 'Next.js Full Course 2024',
            thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=225&fit=crop',
            duration: '45:00',
            views: '234K',
            author: 'WebDev',
            authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
          },
          {
            id: '4',
            title: 'TypeScript Crash Course',
            thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop',
            duration: '28:15',
            views: '156K',
            author: 'CodeAcademy',
            authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face'
          }
        ]
      }

      const mockComments = [
        {
          id: '1',
          content: 'Tutorial yang sangat membantu! Terima kasih sudah sharing ilmunya.',
          author: {
            name: 'Budi Santoso',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face'
          },
          createdAt: '2 hari yang lalu',
          likes: 24,
          replies: [
            {
              id: '1-1',
              content: 'Setuju banget! Sangat jelas penjelasannya.',
              author: {
                name: 'Sarah Lee',
                avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face'
              },
              createdAt: '1 hari yang lalu',
              likes: 8
            }
          ]
        },
        {
          id: '2',
          content: 'Mantap! Request tutorial tentang React Native dong.',
          author: {
            name: 'Ahmad Rizki',
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face'
          },
          createdAt: '3 hari yang lalu',
          likes: 15,
          replies: []
        }
      ]

      setVideo(mockVideo)
      setComments(mockComments)
      setLikeCount(mockVideo.likes)
      setIsLoading(false)
    }

    fetchVideo()
  }, [params.id])

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1)
  }

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed)
  }

  const handleComment = () => {
    if (!newComment.trim() || !session) return

    const comment = {
      id: Date.now().toString(),
      content: newComment,
      author: {
        name: session.user?.name || 'Anonymous',
        avatar: session.user?.image || ''
      },
      createdAt: 'Baru saja',
      likes: 0,
      replies: []
    }

    setComments([comment, ...comments])
    setNewComment('')
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: video?.title,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading video...</p>
        </div>
      </div>
    )
  }

  if (!video) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Video Not Found</h1>
          <p className="text-gray-600 mb-4">The video you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/')}>Go Home</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {/* Video Player */}
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <VideoPlayer
                src={video.videoUrl}
                poster={video.thumbnail}
                title={video.title}
              />
            </div>

            {/* Video Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h1 className="text-xl font-bold mb-2">{video.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Eye className="w-4 h-4" />
                        {video.views.toLocaleString()} views
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {video.createdAt}
                      </span>
                      {video.isPremium && (
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500">
                          <Star className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2 mb-4">
                  <Button
                    variant={isLiked ? "default" : "outline"}
                    size="sm"
                    onClick={handleLike}
                    className="flex items-center gap-2"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    {likeCount.toLocaleString()}
                  </Button>
                  
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <ThumbsDown className="w-4 h-4" />
                  </Button>
                  
                  <Button variant="outline" size="sm" onClick={handleShare} className="flex items-center gap-2">
                    <Share2 className="w-4 h-4" />
                    Share
                  </Button>
                  
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </Button>
                  
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <Flag className="w-4 h-4" />
                    Report
                  </Button>
                </div>

                {/* Channel Info */}
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={video.author.avatar} alt={video.author.name} />
                      <AvatarFallback>{video.author.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{video.author.name}</h3>
                        {video.author.verified && (
                          <div className="w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">
                        {video.author.subscribers.toLocaleString()} subscribers
                      </p>
                    </div>
                  </div>
                  <Button
                    variant={isSubscribed ? "secondary" : "default"}
                    onClick={handleSubscribe}
                    className="flex items-center gap-2"
                  >
                    {isSubscribed ? (
                      <>
                        <Check className="w-4 h-4" />
                        Subscribed
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </div>

                {/* Description */}
                <div className="mt-4">
                  <p className="text-gray-700 whitespace-pre-wrap">{video.description}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {video.tags.map((tag: string) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <MessageCircle className="w-5 h-5" />
                  <h2 className="text-lg font-semibold">
                    {comments.length} Comments
                  </h2>
                </div>

                {/* Add Comment */}
                {session ? (
                  <div className="space-y-3 mb-6">
                    <Textarea
                      placeholder="Add a comment..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="resize-none"
                    />
                    <div className="flex justify-end">
                      <Button onClick={handleComment} disabled={!newComment.trim()}>
                        Comment
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-gray-50 p-4 rounded-lg mb-6 text-center">
                    <p className="text-gray-600 mb-2">Sign in to comment</p>
                    <Button onClick={() => router.push('/auth/signin')}>
                      Sign In
                    </Button>
                  </div>
                )}

                {/* Comments List */}
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="space-y-3">
                      <div className="flex gap-3">
                        <Avatar className="w-10 h-10 flex-shrink-0">
                          <AvatarImage src={comment.author.avatar} alt={comment.author.name} />
                          <AvatarFallback>{comment.author.name[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-sm">{comment.author.name}</h4>
                              <span className="text-xs text-gray-500">{comment.createdAt}</span>
                            </div>
                            <p className="text-sm text-gray-700">{comment.content}</p>
                          </div>
                          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                            <button className="flex items-center gap-1 hover:text-blue-600">
                              <ThumbsUp className="w-4 h-4" />
                              {comment.likes}
                            </button>
                            <button className="hover:text-blue-600">Reply</button>
                          </div>
                        </div>
                      </div>

                      {/* Replies */}
                      {comment.replies.length > 0 && (
                        <div className="ml-12 space-y-3">
                          {comment.replies.map((reply: any) => (
                            <div key={reply.id} className="flex gap-3">
                              <Avatar className="w-8 h-8 flex-shrink-0">
                                <AvatarImage src={reply.author.avatar} alt={reply.author.name} />
                                <AvatarFallback>{reply.author.name[0]}</AvatarFallback>
                              </Avatar>
                              <div className="flex-1">
                                <div className="bg-gray-50 rounded-lg p-2">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-semibold text-sm">{reply.author.name}</h4>
                                    <span className="text-xs text-gray-500">{reply.createdAt}</span>
                                  </div>
                                  <p className="text-sm text-gray-700">{reply.content}</p>
                                </div>
                                <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                                  <button className="flex items-center gap-1 hover:text-blue-600">
                                    <ThumbsUp className="w-3 h-3" />
                                    {reply.likes}
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Related Videos */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-4">Related Videos</h3>
                <div className="space-y-3">
                  {video.relatedVideos.map((relatedVideo: any) => (
                    <div
                      key={relatedVideo.id}
                      className="flex gap-2 cursor-pointer group"
                      onClick={() => router.push(`/video/${relatedVideo.id}`)}
                    >
                      <div className="relative flex-shrink-0">
                        <img
                          src={relatedVideo.thumbnail}
                          alt={relatedVideo.title}
                          className="w-40 h-24 object-cover rounded-lg group-hover:opacity-90 transition-opacity"
                        />
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 rounded">
                          {relatedVideo.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {relatedVideo.title}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">{relatedVideo.author}</p>
                        <p className="text-xs text-gray-500">
                          {relatedVideo.views} views
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}