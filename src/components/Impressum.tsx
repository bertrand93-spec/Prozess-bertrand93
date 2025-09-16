import React from 'react';
import { ArrowLeft, MapPin, User, Mail } from 'lucide-react';

interface ImpressumProps {
  onClose: () => void;
}

export default function Impressum({ onClose }: ImpressumProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-indigo-900">Impressum</h1>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-indigo-900 mb-4 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Angaben gemäß § 5 TMG
              </h2>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-start">
                  <span className="font-semibold min-w-[100px]">Inhaber:</span>
                  <span>Bertrand Mafukua</span>
                </p>
                <p className="flex items-start">
                  <MapPin className="w-4 h-4 mr-2 mt-1 text-indigo-600" />
                  <span>Mozart Str. 27</span>
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-indigo-50 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-indigo-900 mb-4">Kontakt</h2>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-indigo-600" />
                  <span>E-Mail: info@prozessplus.de</span>
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-indigo-900 mb-4">Haftungsausschluss</h2>
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Haftung für Inhalte</h3>
                  <p>
                    Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht unter der Verpflichtung, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">Haftung für Links</h3>
                  <p>
                    Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl">
              <h2 className="text-xl font-semibold text-indigo-900 mb-4">Urheberrecht</h2>
              <p className="text-sm text-gray-600">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}