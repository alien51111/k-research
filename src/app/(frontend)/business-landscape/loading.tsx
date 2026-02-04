import LoadingIcon from "@/components/LoadingIcon";

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="flex flex-col items-center space-y-4">
                <LoadingIcon size="large" />
                <p className="text-gray-500 font-medium animate-pulse">Loading Business Landscape...</p>
            </div>
        </div>
    );
}
