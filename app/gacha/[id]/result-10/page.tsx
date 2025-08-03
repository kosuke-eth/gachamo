import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function GachaResult10Page() {
  const results = [
    { id: 1, name: "サイバー・ナイト", rarity: "SSR", image: "/placeholder.svg?height=120&width=120" },
    { id: 2, name: "デジタル・メイジ", rarity: "SR", image: "/placeholder.svg?height=120&width=120" },
    { id: 3, name: "ハッカー", rarity: "R", image: "/placeholder.svg?height=120&width=120" },
    { id: 4, name: "ドローン", rarity: "R", image: "/placeholder.svg?height=120&width=120" },
    { id: 5, name: "サイバー・ガンナー", rarity: "SR", image: "/placeholder.svg?height=120&width=120" },
    { id: 6, name: "ネオン・アサシン", rarity: "SSR", image: "/placeholder.svg?height=120&width=120" },
    { id: 7, name: "ハッカー", rarity: "R", image: "/placeholder.svg?height=120&width=120" },
    { id: 8, name: "ドローン", rarity: "R", image: "/placeholder.svg?height=120&width=120" },
    { id: 9, name: "デジタル・メイジ", rarity: "SR", image: "/placeholder.svg?height=120&width=120" },
    { id: 10, name: "ハッカー", rarity: "R", image: "/placeholder.svg?height=120&width=120" },
  ]

  const getRarityStyles = (rarity: string) => {
    switch (rarity) {
      case "SSR":
        return {
          border: "border-4 border-pink-500 shadow-lg shadow-pink-500/50 scale-110",
          badge: "bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500",
          glow: "animate-pulse",
        }
      case "SR":
        return {
          border: "border-2 border-yellow-500 shadow-md shadow-yellow-500/30",
          badge: "bg-gradient-to-r from-yellow-400 to-orange-500",
          glow: "",
        }
      case "R":
        return {
          border: "border border-gray-500",
          badge: "bg-gradient-to-r from-gray-400 to-gray-600",
          glow: "",
        }
      default:
        return {
          border: "border border-gray-500",
          badge: "bg-gray-500",
          glow: "",
        }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Particle Effects Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-pink-400 rounded-full animate-ping animation-delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-purple-400 rounded-full animate-ping animation-delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-ping animation-delay-3000"></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
            ガチャ結果
          </h1>
          <p className="text-xl text-slate-300">10連ガチャの結果です！</p>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8 max-w-6xl mx-auto">
          {results.map((result, index) => {
            const styles = getRarityStyles(result.rarity)
            return (
              <Card
                key={`${result.id}-${index}`}
                className={`bg-slate-800/80 ${styles.border} ${styles.glow} transition-all duration-500 hover:scale-105`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-3">
                  <div className="relative mb-3">
                    <img
                      src={result.image || "/placeholder.svg"}
                      alt={result.name}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <Badge className={`absolute -top-2 -right-2 text-white font-bold text-xs ${styles.badge}`}>
                      {result.rarity}
                    </Badge>
                    {result.rarity === "SSR" && (
                      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-pink-500/10 to-transparent animate-pulse rounded-lg"></div>
                    )}
                  </div>
                  <h4 className="text-xs font-semibold text-white text-center leading-tight">{result.name}</h4>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Link href="/gacha/1" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white font-semibold py-4 text-lg shadow-lg shadow-pink-500/25">
              もう10回引く
            </Button>
          </Link>

          <Link href="/collection" className="flex-1">
            <Button
              variant="outline"
              className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/10 font-semibold py-4 text-lg bg-transparent"
            >
              コレクションへ戻る
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
