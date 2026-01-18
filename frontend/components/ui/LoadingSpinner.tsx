export default function LoadingSpinner({ message = 'Loading...' }: { message?: string }) {
    return (
        <div className="flex min-h-[400px] items-center justify-center">
            <div className="text-center">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-amber-700 border-t-transparent mx-auto"></div>
                <p className="mt-4 font-semibold text-stone-700">{message}</p>
            </div>
        </div>
    );
}
