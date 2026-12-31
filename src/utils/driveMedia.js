export function getDriveImageUrl(fileId, width = 800) {
  return fileId ? `https://lh3.googleusercontent.com/d/${fileId}=w${width}` : ''
}

export function getDriveFallbackThumbUrl(fileId, width = 800) {
  return fileId ? `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}` : ''
}

export function getDriveVideoPreviewUrl(fileId) {
  return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : ''
}

export function getDriveViewUrl(fileId) {
  return fileId ? `https://drive.google.com/file/d/${fileId}/view` : ''
}

export function getDriveFolderUrl(folderId) {
  return folderId ? `https://drive.google.com/drive/folders/${folderId}` : ''
}
