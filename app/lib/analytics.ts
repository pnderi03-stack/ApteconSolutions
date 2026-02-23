// Track custom events
export const trackEvent = (eventName: string, eventParams?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('event', eventName, eventParams);
    }
}

// Track page views
export const trackPageView = (url: string) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
        (window as any).gtag('config', 'G-XXXXXXXXXX', {
            page_path: url,
        });
    }
}

// Track form submissions
export const trackFormSubmission = (formName: string) => {
    trackEvent('form_submission', {
        form_name: formName,
    });
}

// Track button clicks
export const trackButtonClick = (buttonName: string, location: string) => {
    trackEvent('button_click', {
        button_name: buttonName,
        location: location,
    });
}

// Track file downloads
export const trackDownload = (fileName: string) => {
    trackEvent('file_download', {
        file_name: fileName,
    });
}