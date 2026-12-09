import { isServerModuleAvailable } from '@/commons/utils/settings'
import { registerFileViewExpandProvider } from '@/commons/utils/fileViewExpandRegistry'
import type { FileViewItem } from '@/commons/types/fileViewItem'

import { expandMailTnefFile } from './queries/expandMailTnefFile.mutation'

const MODULE_NAME = 'MailTnefWebclientPlugin'

function isMailTnefExpandableFile(file: FileViewItem): boolean {
  if (!isServerModuleAvailable(MODULE_NAME)) {
    return false
  }

  return file.extension === 'dat'
}

export function registerMailTnefFileViewExpand(): () => void {
  if (!isServerModuleAvailable(MODULE_NAME)) {
    return () => undefined
  }

  return registerFileViewExpandProvider({
    id: 'mail-tnef',
    matches: isMailTnefExpandableFile,
    expand: (file: FileViewItem) => {
      if (!isServerModuleAvailable(MODULE_NAME)) {
        throw new Error('MailTnefWebclientPlugin is not available')
      }

      return expandMailTnefFile({ Hash: file.hash })
    },
  })
}
