import { lazy, useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import ErrorBoundary from './components/ErrorBoundary'
import Home from './pages/Home'
import Layout from './pages/Layout'
import NotFound from './pages/NotFound'

// The tool pages are downloaded only when they are opened, so the home page loads faster.
const Dashboard = lazy(() => import('./pages/Dashboard'))
const WriteArticle = lazy(() => import('./pages/WriteArticle'))
const BlogTitle = lazy(() => import('./pages/BlogTitle'))
const GenerateImages = lazy(() => import('./pages/GenerateImages'))
const RemoveBackground = lazy(() => import('./pages/RemoveBackground'))
const RemoveObject = lazy(() => import('./pages/RemoveObject'))
const ReviewResume = lazy(() => import('./pages/ReviewResume'))
const Community = lazy(() => import('./pages/Community'))

const App = () => {
    const { pathname } = useLocation()

    // Every new page starts from the top. A link like /#plans goes to its own part instead.
    useEffect(() => {
        if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' })
    }, [pathname])

    return (
        <ErrorBoundary>
            <Toaster position='top-center' />
            <Routes>
                <Route path='/' element={<Home />} />

                <Route path='/ai' element={<Layout />}>
                    <Route index element={<Dashboard />} />
                    <Route path='write-article' element={<WriteArticle />} />
                    <Route path='blog-title' element={<BlogTitle />} />
                    <Route path='generate-images' element={<GenerateImages />} />
                    <Route path='remove-background' element={<RemoveBackground />} />
                    <Route path='remove-object' element={<RemoveObject />} />
                    <Route path='review-resume' element={<ReviewResume />} />
                    <Route path='community' element={<Community />} />
                </Route>

                <Route path='/ai/blog-titles' element={<Navigate to='/ai/blog-title' replace />} />
                <Route path='*' element={<NotFound />} />
            </Routes>
        </ErrorBoundary>
    )
}

export default App
