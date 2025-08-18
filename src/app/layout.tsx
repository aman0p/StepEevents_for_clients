import './globals.css'
import { ThemeProvider } from 'next-themes'
import Header from './components/layout/header'
import Footer from './components/layout/footer/Footer'
import ScrollToTop from './components/scroll-to-top'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Step Events',
  description: 'Crafting exceptional, well experienced & technology driven strategies to drive impactful results.',
  icons: {
    icon: '/images/logo/logo2.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute='class'
          enableSystem={false}
          defaultTheme='light'>
          {/* ---------------------Header Starts-----------------  */}
          <Header />
          {/* ---------------------Header Ends-------------------  */}
          {children}
          {/* ---------------------Footer Starts-----------------  */}
          <Footer />
          {/* ---------------------Footer Ends-----------------  */}
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  )
}
