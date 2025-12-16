import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, ExternalLink, FileText } from "lucide-react"

const researchAreas = [
  {
    title: "Graph Theory & Network Analysis",
    description:
      "Investigating complex network structures, connectivity patterns, and algorithmic solutions for large-scale graph problems.",
    image: "/placeholder.svg?height=300&width=400",
    keyTopics: ["Network Algorithms", "Graph Coloring", "Social Network Analysis", "Spectral Graph Theory"],
    publications: 15,
    projects: 3,
  },
  {
    title: "Machine Learning & Computational Intelligence",
    description:
      "Developing intelligent algorithms for pattern recognition, prediction, and automated decision-making systems.",
    image: "/placeholder.svg?height=300&width=400",
    keyTopics: ["Deep Learning", "Neural Networks", "Pattern Recognition", "Reinforcement Learning"],
    publications: 22,
    projects: 5,
  },
  {
    title: "Mathematical Optimization",
    description:
      "Finding optimal solutions to complex problems using advanced mathematical programming and heuristic methods.",
    image: "/placeholder.svg?height=300&width=400",
    keyTopics: ["Linear Programming", "Metaheuristics", "Multi-objective Optimization", "Combinatorial Optimization"],
    publications: 18,
    projects: 4,
  },
  {
    title: "Financial Mathematics & Risk Analysis",
    description:
      "Applying mathematical models to financial markets, risk assessment, and quantitative trading strategies.",
    image: "/placeholder.svg?height=300&width=400",
    keyTopics: ["Risk Modeling", "Portfolio Optimization", "Algorithmic Trading", "Derivatives Pricing"],
    publications: 12,
    projects: 2,
  },
]

const recentPublications = [
  {
    title: "Efficient Algorithms for Large-Scale Graph Clustering",
    authors: "Johnson, S., Chen, M., Thompson, A.",
    journal: "Journal of Discrete Mathematics",
    year: "2024",
    type: "Journal Article",
  },
  {
    title: "Deep Learning Approaches to Financial Time Series Prediction",
    authors: "Wilson, J., Santos, M., Rodriguez, E.",
    journal: "Computational Finance Quarterly",
    year: "2024",
    type: "Journal Article",
  },
  {
    title: "Multi-objective Optimization in Supply Chain Management",
    authors: "Rodriguez, E., Kim, D.",
    journal: "Operations Research Letters",
    year: "2023",
    type: "Journal Article",
  },
  {
    title: "Graph Neural Networks for Social Network Analysis",
    authors: "Thompson, A., Johnson, S.",
    journal: "International Conference on Machine Learning",
    year: "2023",
    type: "Conference Paper",
  },
]

export default function ResearchPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Research</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our research spans multiple domains of discrete mathematics and computational intelligence, addressing both
            theoretical foundations and practical applications.
          </p>
        </div>

        {/* Research Areas */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Research Areas</h2>
          <div className="space-y-12">
            {researchAreas.map((area, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="p-6">
                    <CardHeader className="p-0 mb-4">
                      <CardTitle className="text-2xl mb-2">{area.title}</CardTitle>
                      <CardDescription className="text-base">{area.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Key Topics:</h4>
                        <div className="flex flex-wrap gap-2">
                          {area.keyTopics.map((topic, topicIndex) => (
                            <Badge key={topicIndex} variant="secondary">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex space-x-6 text-sm text-gray-600 mb-4">
                        <div className="flex items-center space-x-1">
                          <FileText className="w-4 h-4" />
                          <span>{area.publications} Publications</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{area.projects} Active Projects</span>
                        </div>
                      </div>
                      <Button variant="outline">
                        Learn More <ExternalLink className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </div>
                  <div className="p-6 lg:p-0">
                    <Image
                      src={area.image || "/placeholder.svg"}
                      alt={area.title}
                      width={400}
                      height={300}
                      className="rounded-lg w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Publications */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Recent Publications</h2>
          <div className="grid gap-6">
            {recentPublications.map((pub, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{pub.title}</CardTitle>
                      <CardDescription className="mb-2">
                        <strong>Authors:</strong> {pub.authors}
                      </CardDescription>
                      <CardDescription>
                        <strong>Published in:</strong> {pub.journal} ({pub.year})
                      </CardDescription>
                    </div>
                    <Badge variant={pub.type === "Journal Article" ? "default" : "secondary"}>{pub.type}</Badge>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="outline">
              View All Publications <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </section>

        {/* Research Facilities */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Research Facilities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Computing Cluster"
                  width={300}
                  height={200}
                  className="rounded-lg w-full"
                />
                <CardTitle>High-Performance Computing</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  State-of-the-art computing cluster for intensive mathematical computations and large-scale
                  simulations.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Visualization Lab"
                  width={300}
                  height={200}
                  className="rounded-lg w-full"
                />
                <CardTitle>Visualization Laboratory</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Advanced visualization tools for exploring complex mathematical structures and data patterns.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Image
                  src="/placeholder.svg?height=200&width=300"
                  alt="Collaboration Space"
                  width={300}
                  height={200}
                  className="rounded-lg w-full"
                />
                <CardTitle>Collaborative Workspace</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Flexible spaces designed for interdisciplinary collaboration and theoretical development.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
