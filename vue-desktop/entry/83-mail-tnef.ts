import type { DesktopModule } from '@/commons/desktopModules'
import { registerMailTnefFileViewExpand } from '@/features/mail-tnef/registerMailTnefFileViewExpand'

export default {
  registerMain: registerMailTnefFileViewExpand,
  registerNewTab: registerMailTnefFileViewExpand,
} satisfies DesktopModule
