// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createContext, useContext } from 'react'

export interface ChatActionsContextValue {
  scrollMessageToTop: (element: HTMLElement | null) => void
}

const noopScroll = (): void => undefined

export const ChatActionsContext = createContext<ChatActionsContextValue>({
  scrollMessageToTop: noopScroll,
})

export function useChatActionsContext(): ChatActionsContextValue {
  return useContext(ChatActionsContext)
}
