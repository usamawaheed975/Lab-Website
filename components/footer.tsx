import Link from "next/link"
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200/50 py-8">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">DMCI</span>
              </div>
              <span className="font-bold text-lg">DMCI Lab</span>
            </div>
            <p className="text-gray-500 text-sm">Discrete Mathematics and Computation Intelligence Laboratory</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Research Areas</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li>Graph Theory</li>
              <li>Machine Learning</li>
              <li>Optimization</li>
              <li>Financial Mathematics</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/team" className="text-gray-500 hover:text-black">
                  Team
                </Link>
              </li>
              <li>
                <Link href="/research" className="text-gray-500 hover:text-black">
                  Research
                </Link>
              </li>
              <li>
                <Link href="/activities" className="text-gray-500 hover:text-black">
                  Activities
                </Link>
              </li>
              <li>
                <Link href="/phd-opportunities" className="text-gray-500 hover:text-black">
                  PhD Opportunities
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>naveedazam@qau.edu.pk</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+81 70-4303-8672</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>QAU, Islamabad</span>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500 mt-8">
          <p>Code released under the MIT License.</p>
          <p className="mt-2">
            &copy; 2024 Discrete Mathematics and Computation Intelligence Laboratory. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
