import * as bcrypt from 'bcryptjs'
import { prisma } from './prisma'
import { UserRole, UserType } from '@prisma/client'

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

export async function createUser(data: {
  email: string
  password: string
  name: string
  role: UserRole
  userType: UserType
  organizationName?: string
}) {
  const passwordHash = await hashPassword(data.password)
  
  // Calculate trial dates
  const trialStartDate = new Date()
  const trialEndDate = new Date()
  trialEndDate.setDate(trialEndDate.getDate() + 7)

  let organization = null
  if (data.organizationName && data.userType === 'ENTERPRISE') {
    organization = await prisma.organization.findFirst({
      where: { name: data.organizationName },
    })

    organization ??= await prisma.organization.create({
      data: { name: data.organizationName },
    })
  }

  const user = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash,
      name: data.name,
      role: data.role,
      userType: data.userType,
      organizationId: organization?.id,
      trialStartDate,
      trialEndDate,
      isTrialActive: true,
    },
  })

  return user
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email },
    include: {
      organization: true,
      department: true,
    },
  })
}

export async function checkTrialStatus(userId: string): Promise<boolean> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { trialEndDate: true, isTrialActive: true, subscriptionStatus: true },
  })

  if (!user) return false

  // Check if trial is still active
  if (user.isTrialActive && user.trialEndDate) {
    const now = new Date()
    if (now > user.trialEndDate) {
      // Trial expired
      await prisma.user.update({
        where: { id: userId },
        data: { isTrialActive: false },
      })
      return false
    }
    return true
  }

  // Check subscription status
  return user.subscriptionStatus === 'active'
}




