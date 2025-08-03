import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Coins } from "lucide-react"

export default function GachaDetailPage() {
  const prizes = [
    { id: 1, name: "サイバー・ナイト", rarity: "SSR", image: "/placeholder.svg?height=100&width=100" },
    { id: 2, name: "ネオン・アサシン", rarity: "SSR", image: "/placeholder.svg?height=100&width=100" },
    { id: 3, name: "デジタル・メイジ", rarity: "SR", image: "/placeholder.svg?height=100&width=100" },
    { id: 4, name: "サイバー・ガンナー", rarity: "SR", image: "/placeholder.svg?height=100&width=100" },
    { id: 5, name: "ハッカー", rarity: "R", image: "/placeholder.svg?height=100&width=100" },
    { id: 6, name: "ドローン", rarity: "R", image: "/placeholder.svg?height=100&width=100" },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "SSR":
        return "bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500"
      case "SR":
        return "bg-gradient-to-r from-yellow-400 to-orange-500"
      case "R":
        return "bg-gradient-to-r from-gray-400 to-gray-600"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-lg border-b border-purple-500/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/home">
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-white">サイバーパンク幻影</h1>
          </div>

          <div className="flex items-center space-x-2 bg-slate-800/50 rounded-full px-4 py-2">
            <Coins className="w-5 h-5 text-yellow-400" />
            <span className="text-white font-semibold">P 1,500</span>
          </div>
        </div>
      </header>

      {/* Key Visual */}
      <div className="relative h-80 overflow-hidden">
        <img
          src="/placeholder.svg?height=320&width=1200"
          alt="サイバーパンク幻影"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Description */}
        <div className="text-center mb-8">
          <p className="text-lg text-slate-300 mb-6">
            未来都市の闇に潜む戦士たちが集結。限定SSRキャラクターを手に入れて、サイバーパンクの世界を制覇しよう！
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-md mx-auto">
          <Link href="/gacha/1/result" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-4 text-lg shadow-lg shadow-purple-500/25">
              1回引く (P 1000)
            </Button>
          </Link>

          <Link href="/gacha/1/result-10" className="flex-1">
            <Button className="w-full bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-700 hover:to-cyan-700 text-white font-semibold py-4 text-lg shadow-lg shadow-pink-500/25 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/20 to-cyan-400/20 animate-pulse"></div>
              <span className="relative">10回引く (P 10000)</span>
            </Button>
          </Link>
        </div>

        {/* Prize List */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">排出アイテム一覧</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {prizes.map((prize) => (
              <Card
                key={prize.id}
                className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all duration-300"
              >
                <CardContent className="p-4">
                  <div className="relative mb-3">
                    <img
                      src={prize.image || "/placeholder.svg"}
                      alt={prize.name}
                      className="w-full aspect-square object-cover rounded-lg"
                    />
                    <Badge className={`absolute -top-2 -right-2 text-white font-bold ${getRarityColor(prize.rarity)}`}>
                      {prize.rarity}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-semibold text-white text-center">{prize.name}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Rates Link */}
        <div className="text-center">
          <Link href="/rates" className="text-purple-400 hover:text-purple-300 underline transition-colors">
            提供割合はこちら
          </Link>
        </div>
      </div>
    </div>
  )
}
