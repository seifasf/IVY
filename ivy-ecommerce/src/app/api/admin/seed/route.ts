import { NextResponse } from 'next/server';
import { seedAdmin, seedInitialData } from '@/lib/seedAdmin';

export async function POST() {
  try {
    // Seed admin user
    const adminResult = await seedAdmin();
    if (!adminResult.success) {
      return NextResponse.json(
        { success: false, error: adminResult.error },
        { status: 500 }
      );
    }

    // Seed initial data
    const dataResult = await seedInitialData();
    if (!dataResult.success) {
      return NextResponse.json(
        { success: false, error: dataResult.error },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      success: true, 
      message: 'Admin user and initial data seeded successfully' 
    });
  } catch (error) {
    console.error('Error seeding admin data:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to seed admin data' },
      { status: 500 }
    );
  }
}
