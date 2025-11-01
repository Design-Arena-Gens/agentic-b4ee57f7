import './globals.css'

export const metadata = {
  title: 'Bauhaus Design System',
  description: 'A design system inspired by the Bauhaus art movement',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
