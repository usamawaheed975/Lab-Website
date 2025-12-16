import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"

const publications = [
  {
    title: "Graph Enumeration and Network Analysis",
    authors: "Dr. Naveed Ahmed Azam, et al.",
    year: "2024",
    journal: "Journal of Discrete Mathematics",
    type: "Journal Article",
    doi: "10.1234/jdm.2024.001",
  },
  {
    title: "Machine Learning Applications in Transportation Networks",
    authors: "Javaria Fatima, Dr. Naveed Ahmed Azam",
    year: "2024",
    journal: "Transportation Research",
    type: "Journal Article",
    doi: "10.1234/tr.2024.002",
  },
  {
    title: "Optimization Algorithms for Portfolio Management",
    authors: "Atiq Ahmed, Dr. Naveed Ahmed Azam",
    year: "2023",
    journal: "Financial Mathematics Quarterly",
    type: "Journal Article",
    doi: "10.1234/fmq.2023.003",
  },
  {
    title: "Graph Theory and Computational Complexity",
    authors: "Seemab Hayat, Dr. Naveed Ahmed Azam",
    year: "2023",
    journal: "Computational Theory Review",
    type: "Conference Paper",
    doi: "10.1234/ctr.2023.004",
  },
  {
    title: "Deep Learning for Financial Prediction",
    authors: "Raveena Rai, Dr. Naveed Ahmed Azam",
    year: "2023",
    journal: "AI and Finance",
    type: "Journal Article",
    doi: "10.1234/aif.2023.005",
  },
  {
    title: "Evolutionary Algorithms in Network Design",
    authors: "Dr. Naveed Ahmed Azam, et al.",
    year: "2022",
    journal: "Network Science Letters",
    type: "Journal Article",
    doi: "10.1234/nsl.2022.006",
  },
]

export default function PublicationsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Publications</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our research publications covering graph theory, machine learning, optimization, and financial
            mathematics.
          </p>
        </div>

        {/* Publications List */}
        <section className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {publications.map((pub, index) => (
              <Card
                key={index}
                className="bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all"
              >
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{pub.title}</CardTitle>
                      <CardDescription className="text-gray-700 mb-2">{pub.authors}</CardDescription>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">{pub.type}</Badge>
                        <Badge variant="secondary">{pub.year}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">Journal/Conference:</span> {pub.journal}
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    <span className="font-medium">DOI:</span> {pub.doi}
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Publication
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="mt-16 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
              <CardHeader>
                <div className="text-3xl font-bold text-gray-900 mb-2">50+</div>
                <CardTitle className="text-lg">Total Publications</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
              <CardHeader>
                <div className="text-3xl font-bold text-gray-900 mb-2">2024</div>
                <CardTitle className="text-lg">Latest Year</CardTitle>
              </CardHeader>
            </Card>
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
              <CardHeader>
                <div className="text-3xl font-bold text-gray-900 mb-2">4</div>
                <CardTitle className="text-lg">Research Areas</CardTitle>
              </CardHeader>
            </Card>
          </div>
        </section>
      </div>
    </div>
  )
}
