import { getAjax } from '@/api/ajax'
import { isFailedApiResult, shouldDisplayApiError } from '@/api/processApiResponse'
import { showErrorByCode } from '@/commons/utils/apiErrors'
import { createFileViewItemsFromRaw } from '@/commons/composables/useFileViewItemActions'
import type { FileViewItem } from '@/commons/types/fileViewItem'

export interface ExpandMailTnefFileParams {
  Hash: string
}

export async function expandMailTnefFile(params: ExpandMailTnefFileParams): Promise<FileViewItem[]> {
  const response = await getAjax().post({
    module: 'MailTnefWebclientPlugin',
    method: 'ExpandFile',
    parameters: params,
  })

  if (isFailedApiResult(response.Result)) {
    if (shouldDisplayApiError(response.ErrorCode)) {
      showErrorByCode(response)
    }

    throw new Error('Expand TNEF attachment request failed')
  }

  return createFileViewItemsFromRaw(response.Result)
}
