import { PrismaClient, UserRole, UserType, TaskStatus, TaskPriority, CommunicationType } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding test data...')

  // Hash password for test users
  const testPassword = 'Test1234!'
  const passwordHash = await bcrypt.hash(testPassword, 12)

  // Calculate trial dates (7 days from now)
  const trialStartDate = new Date()
  const trialEndDate = new Date()
  trialEndDate.setDate(trialEndDate.getDate() + 7)

  // Create test organization
  let testOrg = await prisma.organization.findFirst({
    where: { name: 'Test Corp' },
  })

  testOrg ??= await prisma.organization.create({
    data: {
      name: 'Test Corp',
      domain: 'testcorp.com',
    },
  })

  // Create test department
  let testDept = await prisma.department.findFirst({
    where: {
      name: 'Engineering',
      organizationId: testOrg.id,
    },
  })

  testDept ??= await prisma.department.create({
    data: {
      name: 'Engineering',
      organizationId: testOrg.id,
    },
  })

  // Test User 1: CEO (Enterprise)
  await prisma.user.upsert({
    where: { email: 'ceo@testcorp.com' },
    update: {},
    create: {
      email: 'ceo@testcorp.com',
      passwordHash,
      name: 'John CEO',
      role: UserRole.CEO,
      userType: UserType.ENTERPRISE,
      organizationId: testOrg.id,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Test User 2: Department Head (Enterprise)
  await prisma.user.upsert({
    where: { email: 'depthead@testcorp.com' },
    update: {},
    create: {
      email: 'depthead@testcorp.com',
      passwordHash,
      name: 'Sarah Manager',
      role: UserRole.DEPARTMENT_HEAD,
      userType: UserType.ENTERPRISE,
      organizationId: testOrg.id,
      departmentId: testDept.id,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Test User 3: Employee (Enterprise)
  await prisma.user.upsert({
    where: { email: 'employee@testcorp.com' },
    update: {},
    create: {
      email: 'employee@testcorp.com',
      passwordHash,
      name: 'Mike Employee',
      role: UserRole.EMPLOYEE,
      userType: UserType.ENTERPRISE,
      organizationId: testOrg.id,
      departmentId: testDept.id,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Test User 4: SMB Owner
  await prisma.user.upsert({
    where: { email: 'smb@example.com' },
    update: {},
    create: {
      email: 'smb@example.com',
      passwordHash,
      name: 'Lisa Business',
      role: UserRole.SMB_OWNER,
      userType: UserType.SMB,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Test User 5: Solo Entrepreneur
  const solo = await prisma.user.upsert({
    where: { email: 'solo@example.com' },
    update: {},
    create: {
      email: 'solo@example.com',
      passwordHash,
      name: 'Alex Creator',
      role: UserRole.SOLO_ENTREPRENEUR,
      userType: UserType.SOLO,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Test User 6: Individual User (Works for company, but company hasn't signed up)
  const individual = await prisma.user.upsert({
    where: { email: 'jane.doe@acmecorp.com' },
    update: {},
    create: {
      email: 'jane.doe@acmecorp.com',
      passwordHash,
      name: 'Jane Doe',
      role: UserRole.SOLO_ENTREPRENEUR,
      userType: UserType.SOLO,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  // Create some sample tasks for the solo user
  await prisma.task.createMany({
    data: [
      {
        title: 'Review Q4 marketing campaign',
        description: 'Analyze performance metrics and prepare report',
        status: TaskStatus.PENDING,
        priority: TaskPriority.HIGH,
        userId: solo.id,
        dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      },
      {
        title: 'Follow up with client',
        description: 'Call client about project proposal',
        status: TaskStatus.PENDING,
        priority: TaskPriority.URGENT,
        userId: solo.id,
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
      },
      {
        title: 'Update website content',
        description: 'Add new product descriptions',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        userId: solo.id,
      },
      {
        title: 'Complete project documentation',
        description: 'Document API endpoints',
        status: TaskStatus.COMPLETED,
        priority: TaskPriority.LOW,
        userId: solo.id,
        completedAt: new Date(),
      },
    ],
    skipDuplicates: true,
  })

  // Create sample tasks for individual user (works for company, but company hasn't signed up)
  await prisma.task.createMany({
    data: [
      {
        title: 'Prepare quarterly report for manager',
        description: 'Compile sales data and create presentation',
        status: TaskStatus.PENDING,
        priority: TaskPriority.HIGH,
        userId: individual.id,
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      },
      {
        title: 'Follow up on pending invoices',
        description: 'Contact clients about overdue payments',
        status: TaskStatus.PENDING,
        priority: TaskPriority.URGENT,
        userId: individual.id,
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
      },
      {
        title: 'Update project timeline',
        description: 'Revise Gantt chart with new deadlines',
        status: TaskStatus.IN_PROGRESS,
        priority: TaskPriority.MEDIUM,
        userId: individual.id,
      },
    ],
    skipDuplicates: true,
  })

  // Create sample communications
  await prisma.communication.createMany({
    data: [
      {
        type: CommunicationType.EMAIL,
        subject: 'Project Update Request',
        content: 'Hi, could you please provide an update on the current project status? We need to review the progress before the next meeting.',
        summary: 'Email requesting project status update',
        source: 'client@example.com',
        userId: solo.id,
      },
      {
        type: CommunicationType.MEETING,
        subject: 'Team Standup',
        content: 'Discussed current sprint progress, blockers, and next steps. Action items: Review PRs, update documentation, schedule demo.',
        summary: 'Team standup meeting notes',
        source: 'Zoom Meeting',
        userId: solo.id,
      },
      {
        type: CommunicationType.EMAIL,
        subject: 'Meeting Request - Budget Review',
        content: 'Hi Jane, can we schedule a meeting to review the Q4 budget? I need your input on the marketing allocation.',
        summary: 'Email requesting budget review meeting',
        source: 'manager@acmecorp.com',
        userId: individual.id,
      },
      {
        type: CommunicationType.MEETING,
        subject: 'Weekly Team Sync',
        content: 'Discussed project milestones, resource allocation, and upcoming deadlines. Action items: Update stakeholders, prepare status report.',
        summary: 'Weekly team synchronization meeting',
        source: 'Microsoft Teams',
        userId: individual.id,
      },
    ],
    skipDuplicates: true,
  })

  // Create sample KPIs
  await prisma.kPI.createMany({
    data: [
      {
        name: 'Daily Sales Target',
        description: 'Target daily sales revenue',
        target: 5000,
        current: 3200,
        unit: 'USD',
        period: 'daily',
        userId: solo.id,
      },
      {
        name: 'Customer Response Time',
        description: 'Average time to respond to customer inquiries',
        target: 2,
        current: 1.5,
        unit: 'hours',
        period: 'daily',
        userId: solo.id,
      },
      {
        name: 'Content Posts',
        description: 'Number of social media posts per week',
        target: 7,
        current: 5,
        unit: 'posts',
        period: 'weekly',
        userId: solo.id,
      },
      {
        name: 'Tasks Completed Per Day',
        description: 'Personal productivity metric for work tasks',
        target: 8,
        current: 6,
        unit: 'tasks',
        period: 'daily',
        userId: individual.id,
      },
      {
        name: 'Email Response Time',
        description: 'Average time to respond to work emails',
        target: 4,
        current: 3.2,
        unit: 'hours',
        period: 'daily',
        userId: individual.id,
      },
      {
        name: 'Project Milestones',
        description: 'Number of project milestones completed this month',
        target: 5,
        current: 3,
        unit: 'milestones',
        period: 'monthly',
        userId: individual.id,
      },
    ],
    skipDuplicates: true,
  })

  console.log('✅ Test data seeded successfully!')
  console.log('\n📋 Test Accounts Created:')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('CEO (Enterprise):')
  console.log('  Email: ceo@testcorp.com')
  console.log('  Password: Test1234!')
  console.log('\nDepartment Head (Enterprise):')
  console.log('  Email: depthead@testcorp.com')
  console.log('  Password: Test1234!')
  console.log('\nEmployee (Enterprise):')
  console.log('  Email: employee@testcorp.com')
  console.log('  Password: Test1234!')
  console.log('\nSMB Owner:')
  console.log('  Email: smb@example.com')
  console.log('  Password: Test1234!')
  console.log('\nSolo Entrepreneur:')
  console.log('  Email: solo@example.com')
  console.log('  Password: Test1234!')
  console.log('\nIndividual User (Company email, personal use):')
  console.log('  Email: jane.doe@acmecorp.com')
  console.log('  Password: Test1234!')
  console.log('  Note: Works for company, but company hasn\'t signed up')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('\n💡 All accounts have a 7-day free trial active')
  console.log('💡 The solo account has sample tasks, communications, and KPIs')
  console.log('💡 The individual account (jane.doe@acmecorp.com) has work-related sample data')
}

// Top-level await not supported in CJS format with tsx, using IIFE instead
// This is a seed script that runs with tsx, which doesn't support ESM top-level await
void (async () => {
  try {
    await main()
  } catch (e) {
    console.error('❌ Error seeding:', e)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
})()

