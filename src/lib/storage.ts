import type { Survey, Answers } from '../types/survey'

const SURVEY_KEY = 'voxly-survey'
const ANSWERS_KEY = 'voxly-answers'

/** 检查 localStorage 是否可用 */
function isStorageAvailable(): boolean {
  try {
    const key = '__voxly_test__'
    localStorage.setItem(key, '1')
    localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

/** 保存问卷数据到 localStorage */
export function saveSurvey(survey: Survey): void {
  if (!isStorageAvailable()) {
    console.warn('[Voxly] localStorage 不可用，无法保存问卷')
    return
  }
  try {
    localStorage.setItem(SURVEY_KEY, JSON.stringify(survey))
  } catch (e) {
    console.error('[Voxly] 保存问卷失败:', e)
  }
}

/** 从 localStorage 读取问卷数据 */
export function getSurvey(): Survey | null {
  if (!isStorageAvailable()) return null
  try {
    const raw = localStorage.getItem(SURVEY_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Survey
  } catch {
    return null
  }
}

/** 保存作答记录到 localStorage */
export function saveAnswers(answers: Answers): void {
  if (!isStorageAvailable()) {
    console.warn('[Voxly] localStorage 不可用，无法保存作答记录')
    return
  }
  try {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(answers))
  } catch (e) {
    console.error('[Voxly] 保存作答记录失败:', e)
  }
}

/** 从 localStorage 读取作答记录 */
export function getAnswers(): Answers {
  if (!isStorageAvailable()) return {}
  try {
    const raw = localStorage.getItem(ANSWERS_KEY)
    if (!raw) return {}
    return JSON.parse(raw) as Answers
  } catch {
    return {}
  }
}

/** 清空作答记录 */
export function clearAnswers(): void {
  if (!isStorageAvailable()) return
  try {
    localStorage.removeItem(ANSWERS_KEY)
  } catch (e) {
    console.error('[Voxly] 清空作答记录失败:', e)
  }
}
