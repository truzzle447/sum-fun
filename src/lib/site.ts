export const SITE_URL = 'https://sumfunacademy.co.za'
export const WHATSAPP_NUMBER = '27640615872'
export const PHONE_DISPLAY = '+27 64 061 5872'
export const INSTAGRAM_URL = 'https://www.instagram.com/sumfun_academy/'
export const INSTAGRAM_HANDLE = '@sumfun_academy'

export const DEFAULT_WHATSAPP_TEXT =
  "Hi Tshepang, I'd like to book a first SumFun Academy maths lesson. The learner is in Grade ___ and needs help with ___."

export function whatsappUrl(message: string = DEFAULT_WHATSAPP_TEXT): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const GRADES = ['8', '9', '10', '11', '12'] as const
export type Grade = (typeof GRADES)[number]

export const GOALS = [
  'Catch up on gaps',
  'Keep up with current schoolwork',
  'Prepare for a test or exam',
  'Matric / Grade 12 Mathematics',
  'Build confidence and independence',
] as const

export const FORMATS = [
  'Online',
  'In-person in Johannesburg',
  'Not sure yet',
] as const

export type EnquiryFields = {
  grade: Grade | ''
  goal: string
  format: string
  message: string
}

export function buildEnquiryMessage(fields: EnquiryFields): string {
  const lines = [
    'Hi Tshepang, I found SumFun Academy through the website and would like to book a first maths lesson.',
    '',
    `Learner grade: ${fields.grade ? `Grade ${fields.grade}` : '___'}`,
    `Goal / focus: ${fields.goal || '___'}`,
    `Lesson format: ${fields.format || '___'}`,
  ]

  const note = fields.message.trim()
  if (note) {
    lines.push(`Message: ${note}`)
  }

  return lines.join('\n')
}

export const FAQS = [
  {
    question: 'Is SumFun Academy aligned with the CAPS curriculum?',
    answer:
      'Yes. Lessons follow the CAPS Mathematics curriculum for Grade 8–12, including Matric / Grade 12 Mathematics. Work is matched to what the learner is doing at school, then rebuilt from first principles so the method and the reasoning both make sense.',
  },
  {
    question: 'Do you offer online tutoring, or only in-person lessons in Johannesburg?',
    answer:
      'Both. SumFun Academy offers online tutoring for Grade 8–12 learners, and selected in-person lessons in Johannesburg. When you enquire, tell us which format you prefer and we will confirm what is available.',
  },
  {
    question: 'What happens in the first lesson?',
    answer:
      'The first lesson is a normal tutoring session. We look at the learner’s grade, current schoolwork and the topics that feel stuck, then start teaching from there so later lessons can build on what is already understood.',
  },
  {
    question: 'When are lessons scheduled?',
    answer:
      'Lessons are arranged around the school week, including after-school times and weekends where possible. Share the learner’s grade, school commitments and preferred format on WhatsApp, and we will suggest a realistic weekly slot.',
  },
  {
    question: 'How do parents receive feedback?',
    answer:
      'Parents can expect structured lessons, honest feedback and a clear picture of what was covered, what is improving and what still needs practice. The aim is steady progress the learner can use independently, not dependence on tutoring.',
  },
  {
    question: 'Which grades and topics do you cover?',
    answer:
      'SumFun Academy tutors CAPS Mathematics from Grade 8 to Grade 12. That includes algebra, geometry, functions, trigonometry, analytical geometry, calculus, probability and Matric exam preparation.',
  },
] as const
