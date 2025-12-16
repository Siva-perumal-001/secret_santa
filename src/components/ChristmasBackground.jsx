export default function ChristmasBackground({ children }) {
    return (
      <div
        className="relative min-h-screen w-full flex items-center justify-center px-4 bg-no-repeat bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1512389142860-9c449e58a543)"
        }}
      >
        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/70"></div>
  
        {/* CONTENT */}
        <div className="relative z-30 w-full max-w-sm">
          {children}
        </div>
      </div>
    );
  }
  