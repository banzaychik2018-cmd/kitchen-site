import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Валидация
    if (!body.phone) {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      )
    }

    // Здесь можешь добавить логику сохранения в БД
    console.log('New order:', body)

    // Пример: отправка на email (потом добавим)
    // await sendEmail(body)

    return NextResponse.json(
      { 
        success: true, 
        message: 'Order received! We will contact you soon.',
        data: body
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Orders API' })
}