// components/SectionDivider.js
export default function SectionDivider() {
    return (
        <div className="relative h-12 md:h-16 w-full overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-px bg-gray-300/50"></div>
                <div className="w-1 h-1 rounded-full bg-gray-300/50 mx-3"></div>
                <div className="w-12 h-px bg-gray-300/50"></div>
            </div>
        </div>
    );
}