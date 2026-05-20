export default function SectionSkeleton() {
  return (
    <div className="py-20" style={{ backgroundColor: '#F5EDE0' }}>
      <div className="mx-auto max-w-7xl px-4">
        {/* Header skeleton */}
        <div className="mx-auto mb-12 flex flex-col items-center gap-3">
          <div
            className="h-4 w-24 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
            }}
          />
          <div
            className="h-8 w-64 rounded-lg"
            style={{
              background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s infinite',
              animationDelay: '0.1s',
            }}
          />
        </div>
        {/* Cards skeleton */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-2xl overflow-hidden" style={{ backgroundColor: '#FAF6F0' }}>
              <div
                className="h-48 w-full"
                style={{
                  background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 1.5s infinite',
                  animationDelay: `${i * 0.15}s`,
                }}
              />
              <div className="p-5 space-y-3">
                <div className="h-4 w-3/4 rounded" style={{ background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
                <div className="h-3 w-full rounded" style={{ background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
                <div className="h-3 w-1/2 rounded" style={{ background: 'linear-gradient(90deg, #EDE0CC 25%, #E0D5C5 50%, #EDE0CC 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.5s infinite' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
