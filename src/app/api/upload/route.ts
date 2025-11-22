import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const video = formData.get('video') as File
    const thumbnail = formData.get('thumbnail') as File
    const title = formData.get('title') as string
    const description = formData.get('description') as string
    const categoryId = formData.get('categoryId') as string
    const authorId = formData.get('authorId') as string
    const isPremium = formData.get('isPremium') === 'true'

    if (!video || !thumbnail || !title || !authorId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create uploads directory if it doesn't exist
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    const videosDir = join(process.cwd(), 'public', 'videos')
    
    try {
      await mkdir(uploadsDir, { recursive: true })
      await mkdir(videosDir, { recursive: true })
    } catch (error) {
      // Directory already exists
    }

    // Generate unique filenames
    const videoId = `video_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const videoExtension = video.name.split('.').pop()
    const thumbnailExtension = thumbnail.name.split('.').pop()
    
    const videoFileName = `${videoId}.${videoExtension}`
    const thumbnailFileName = `${videoId}_thumb.${thumbnailExtension}`
    
    const videoPath = join(videosDir, videoFileName)
    const thumbnailPath = join(uploadsDir, thumbnailFileName)

    // Save files
    const videoBytes = await video.arrayBuffer()
    const thumbnailBytes = await thumbnail.arrayBuffer()
    
    await writeFile(videoPath, Buffer.from(videoBytes))
    await writeFile(thumbnailPath, Buffer.from(thumbnailBytes))

    // Create video record in database
    const newVideo = await db.video.create({
      data: {
        title,
        description,
        thumbnail: `/uploads/${thumbnailFileName}`,
        authorId,
        categoryId: categoryId || null,
        isPremium,
        status: 'PROCESSING'
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            avatar: true,
          }
        },
        category: true
      }
    })

    // Start transcoding process (in production, this would be a background job)
    // For now, we'll simulate it
    setTimeout(async () => {
      try {
        // Create transcoded records for different qualities
        await db.transcoded.createMany({
          data: [
            {
              videoId: newVideo.id,
              quality: '360p',
              filePath: `/videos/${videoId}_360p.m3u8`
            },
            {
              videoId: newVideo.id,
              quality: '480p',
              filePath: `/videos/${videoId}_480p.m3u8`
            },
            {
              videoId: newVideo.id,
              quality: '720p',
              filePath: `/videos/${videoId}_720p.m3u8`
            },
            {
              videoId: newVideo.id,
              quality: '1080p',
              filePath: `/videos/${videoId}_1080p.m3u8`
            }
          ]
        })

        // Update video status to APPROVED
        await db.video.update({
          where: { id: newVideo.id },
          data: { status: 'APPROVED' }
        })
      } catch (error) {
        console.error('Error in transcoding process:', error)
        // Update video status to REJECTED if transcoding fails
        await db.video.update({
          where: { id: newVideo.id },
          data: { status: 'REJECTED' }
        })
      }
    }, 5000) // Simulate 5 seconds processing time

    return NextResponse.json({
      success: true,
      video: newVideo,
      message: 'Video uploaded successfully. Processing will begin shortly.'
    }, { status: 201 })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload video' },
      { status: 500 }
    )
  }
}