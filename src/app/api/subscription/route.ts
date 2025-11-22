import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { userId, type } = await request.json()

    if (!userId || !type) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Calculate end date based on subscription type
    const startDate = new Date()
    const endDate = new Date(startDate)
    
    if (type === 'MONTHLY') {
      endDate.setMonth(endDate.getMonth() + 1)
    } else if (type === 'YEARLY') {
      endDate.setFullYear(endDate.getFullYear() + 1)
    }

    // Create or update subscription
    const subscription = await db.subscription.upsert({
      where: { userId },
      update: {
        type,
        status: 'active',
        startDate,
        endDate,
      },
      create: {
        userId,
        type,
        status: 'active',
        startDate,
        endDate,
      }
    })

    // Update user role to PREMIUM
    await db.user.update({
      where: { id: userId },
      data: { role: 'PREMIUM' }
    })

    return NextResponse.json({
      success: true,
      subscription,
      message: 'Subscription activated successfully'
    })

  } catch (error) {
    console.error('Subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to create subscription' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const subscription = await db.subscription.findFirst({
      where: { 
        userId,
        status: 'active',
        endDate: {
          gte: new Date()
        }
      },
      orderBy: { createdAt: 'desc' }
    })

    const isActive = subscription && new Date(subscription.endDate) > new Date()

    return NextResponse.json({
      isActive,
      subscription,
      endDate: subscription?.endDate || null
    })

  } catch (error) {
    console.error('Subscription check error:', error)
    return NextResponse.json(
      { error: 'Failed to check subscription' },
      { status: 500 }
    )
  }
}