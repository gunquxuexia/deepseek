import { supabase } from './type'

export const uploadFile = async (file: File) => {
  const fileName = file.name
  const { data, error } = await supabase.storage.from('file').upload(fileName, file)
  if (error) {
    alert('上传失败' + error.message)
    return
  }
  const { data: urlData } = supabase.storage.from('file').getPublicUrl(fileName)
  return urlData.publicUrl


}


