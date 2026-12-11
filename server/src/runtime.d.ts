declare module '*rdfz-runtime/server.cjs' {
  interface Student {
    kind: 'student' | 'guest'
    studentId: string
    name: string
    schoolId: string
    classId: string | null
    className: string | null
    studentNumber: string | null
    group?: unknown
  }
  interface RuntimeServices {
    chatCompletion(input: {
      messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>
      maxTokens?: number
      timeoutMs?: number
      signal?: AbortSignal
    }): Promise<{ content: string }>
  }
  const runtime: {
    startLessonApplication(handler: (input: {
      request: Request
      context: {
        student?: Student | null
        teacher?: { userId: string; classIds: string[] | null } | null
        dataScope?: { dataRoot: string; mode: 'class' | 'shared' }
      }
      pathSegments: string[]
      runtimeServices: RuntimeServices
    }) => Promise<Response>): void
  }
  export default runtime
}
