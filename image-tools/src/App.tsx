import './App.css'
import { useState } from 'react'
import type { ChangeEvent } from 'react'

type ImageFile = {
  file: File
  url: string
}
function App() {
  const [files, setFiles] = useState<ImageFile[]>([])

  function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    files.forEach((image) => {
      URL.revokeObjectURL(image.url)
    })

    const selectedFiles = Array.from(event.target.files ?? []).map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }))

    setFiles(selectedFiles)
  }

  function formatedFileSize(size: number) {
    return `${(size / 1024).toFixed(2)} KB`
  }

  function getImageDimensions(url: string) {
    return new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image()

      img.onload = () => {
        resolve({
          width: img.width,
          height: img.height,
        })
      }
      img.src = url
    })
  }

  return (
    <main>
      <h1>Image Tools</h1>
      <p>Processador de Imagens</p>
      <input type="file" multiple accept="image/*" onChange={handleFiles} />
      <ul>
        {files.map((image) => (
          <li key={image.file.name}>
            <p>{image.file.name}</p>
            <p>{formatedFileSize(image.file.size)}</p>
            <img src={image.url} alt={image.file.name} width={150} />
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
