import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function POST(request) {
  try {
    const { name, description } = await request.json()

    if (!name || name.trim().length === 0) {
      return NextResponse.json({ error: 'Group name is required' }, { status: 400 })
    }

    // For now, we'll create without user association to test
    const group = await prisma.group.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
      }
    })

    return NextResponse.json({ 
      message: 'Group created successfully',
      group 
    }, { status: 201 })

  } catch (error) {
    console.error('Create group error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  } finally {
    await prisma.$disconnect()
  }
}