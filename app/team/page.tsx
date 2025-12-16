import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, Globe } from 'lucide-react'
import AnimatedGraphBackground from "@/components/animated-graph-background"

const principalInvestigator = {
  name: "Dr. Naveed Ahmed Azam",
  role: "Principal Investigator & Laboratory Director",
  specialization: "Graph Theory, Machine Learning, Optimization, Financial Mathematics",
  bio: "Leading researcher in discrete mathematics with expertise in solving theoretical and applied real-world problems, particularly focused on challenges faced by Pakistan.",
  image: "/images/pi-photo.png",
  email: "naveedazam@qau.edu.pk",
  website: "https://scholar.google.com/citations?user=HAmYWkQAAAAJ&hl=en",
}

const phdStudents = [
  {
    name: "Javaria Fatima",
    field: "Optimization and Machine Learning",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Atiq Ahmed",
    field: "Machine Learning",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Seemab Hayat",
    field: "Graph Theory",
    image: "/placeholder.svg?height=200&width=200",
  },
  {
    name: "Raveena Rai",
    field: "Machine Learning",
    image: "/placeholder.svg?height=200&width=200",
  },
]

const mphilStudents = [
  { name: "Nihar Alikanwal" },
  { name: "Akasha Ashraf" },
  { name: "Aniqa Iqbal" },
  { name: "Bushra Sohail" },
]

const alumni = [
  { name: "Ilyas Ahmed", degree: "MS (2024)" },
  { name: "Muniba Batool", degree: "MS (2024)" },
  { name: "Muhammad Aqib", degree: "MS (2024)" },
  { name: "Arsalan Ahmed", degree: "MS (2024)" },
  { name: "Sadaf Nisar", degree: "MS (2024)" },
  { name: "Usama Waheed", degree: "MS (2024)" },
  { name: "Fatime", degree: "MS (2024)" },
  { name: "Iqra", degree: "MS (2024)" },
  { name: "Rabbia", degree: "MS (2024)" },
]

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gray-50/30">
      <AnimatedGraphBackground />

      <div className="relative py-12">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-light mb-4 text-gray-900">Our Team</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the dedicated researchers and students who drive innovation in discrete mathematics and computational
              intelligence.
            </p>
          </div>

          {/* Principal Investigator Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-light mb-8 text-gray-900">Principal Investigator</h2>
            <Card className="overflow-hidden bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all max-w-4xl mx-auto">
              <div className="grid lg:grid-cols-3 gap-8 p-8">
                <div className="text-center">
                  <div className="relative w-48 h-48 mx-auto mb-6">
                    <Image
                      src={principalInvestigator.image || "/placeholder.svg"}
                      alt={principalInvestigator.name}
                      fill
                      className="rounded-lg object-cover shadow-lg"
                    />
                  </div>
                  <div className="flex justify-center space-x-4">
                    <a href={`mailto:${principalInvestigator.email}`} className="text-gray-400 hover:text-blue-600">
                      <Mail className="w-5 h-5" />
                    </a>
                    <a href={principalInvestigator.website} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-600">
                      <Globe className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="lg:col-span-2">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-2xl font-medium">{principalInvestigator.name}</CardTitle>
                    <CardDescription className="text-lg font-medium text-blue-600">{principalInvestigator.role}</CardDescription>
                    <Badge variant="secondary" className="w-fit">
                      {principalInvestigator.specialization}
                    </Badge>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-gray-600 leading-relaxed">{principalInvestigator.bio}</p>
                  </CardContent>
                </div>
              </div>
            </Card>
          </section>

          {/* PhD Students Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-light mb-8 text-gray-900">Current PhD Students</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {phdStudents.map((student, index) => (
                <Card key={index} className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
                  <CardHeader>
                    <div className="mx-auto mb-4">
                      <Image
                        src={student.image || "/placeholder.svg"}
                        alt={student.name}
                        width={150}
                        height={150}
                        className="rounded-full mx-auto"
                      />
                    </div>
                    <CardTitle className="text-lg font-medium">{student.name}</CardTitle>
                    <CardDescription className="font-medium text-green-600">{student.field}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          {/* MPhil Students Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-light mb-8 text-gray-900">MPhil Students</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mphilStudents.map((student, index) => (
                <Card key={index} className="text-center bg-white/60 backdrop-blur-sm border-gray-200/50 hover:bg-white/80 transition-all">
                  <CardHeader>
                    <CardTitle className="text-base font-medium">{student.name}</CardTitle>
                    <CardDescription className="text-sm text-purple-600">MPhil Student</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </section>

          {/* Alumni Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-light mb-8 text-gray-900">Alumni</h2>
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200/50">
              <CardHeader>
                <CardTitle className="text-xl font-medium">Recent Graduates</CardTitle>
                <CardDescription>Our accomplished alumni who have completed their degrees</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {alumni.map((alum, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-gray-50/50 rounded-lg">
                      <span className="font-medium text-gray-900">{alum.name}</span>
                      <Badge variant="outline" className="text-xs bg-white/50">
                        {alum.degree}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Join Us Section */}
          <section className="bg-blue-50/60 backdrop-blur-sm rounded-lg p-8 text-center">
            <h2 className="text-2xl font-light mb-4 text-gray-900">Join Our Team</h2>
            <p className="text-gray-600 mb-6">
              We're always looking for talented researchers and students to join our laboratory.
            </p>
            <div className="flex justify-center space-x-4">
              <a href="/phd-opportunities" className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
                PhD Opportunities
              </a>
              <a href="/contact" className="border border-gray-900 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors">
                Contact Us
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
