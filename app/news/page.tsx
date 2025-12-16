import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"

const recentNews = [
  {
    title: "Congratulations Mrs Javaria Fatimah",
    date: "December 2024",
    category: "Achievement",
    content:
      "Congratulations Mrs Javaria Fatimah for visiting Kyoto University on ERCIP Scholarship. This is a remarkable achievement and recognition of her excellent research work.",
  },
  {
    title: "Congratulations to Seemab Hayat",
    date: "December 2024",
    category: "Publication",
    content:
      "Congratulations to Seemab Hayat for his publication. His research contributes significantly to the field of Graph Theory.",
  },
  {
    title: "Congratulations to Usama Khan",
    date: "December 2024",
    category: "Career",
    content:
      "Congratulations to Usama Khan for being selected as a lecturer at University of Lakki Marwat. We wish him success in his new position.",
  },
]

const pastNews = [
  {
    title: "Lab Founded",
    date: "2020",
    category: "Milestone",
    content:
      "DMCI Lab was established at Quaid-i-Azam University to promote research in discrete mathematics and computational intelligence.",
  },
  {
    title: "Research Growth",
    date: "2021-2023",
    category: "Milestone",
    content:
      "The lab has grown to include multiple PhD students and MPhil candidates working on cutting-edge research projects.",
  },
]

export default function NewsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">News & Announcements</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with our latest achievements, announcements, and laboratory news.
          </p>
        </div>

        {/* Recent News */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Recent Announcements</h2>
          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
            {recentNews.map((news, index) => (
              <Card
                key={index}
                className="bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all"
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary">{news.category}</Badge>
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {news.date}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{news.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-700 leading-relaxed">{news.content}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Past News */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Milestones</h2>
          <div className="space-y-4">
            {pastNews.map((news, index) => (
              <Card
                key={index}
                className="bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all"
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{news.title}</CardTitle>
                      <CardDescription className="mt-1">{news.content}</CardDescription>
                    </div>
                    <Badge variant="outline">{news.date}</Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
