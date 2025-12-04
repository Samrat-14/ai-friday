import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Clause {
  id: string;
  riskLevel: 'critical' | 'high' | 'medium' | 'low';
  startOffset: number;
  endOffset: number;
}

interface DocumentViewerProps {
  text: string;
  clauses: Clause[];
  selectedClauseId?: string;
  onSelectClause: (clause: Clause) => void;
}

function getRiskHighlightClass(level: string) {
  switch (level) {
    case 'critical':
      return 'highlight-critical';
    case 'high':
      return 'highlight-high';
    case 'medium':
      return 'highlight-medium';
    case 'low':
      return 'highlight-low';
    default:
      return 'highlight-low';
  }
}

export function DownloadPdf() {
  const clauses: any = [];
  const renderTextWithHighlights = () => {
    const selectedClauseId = '1';
    const text = `SERVICE AGREEMENT

This Service Agreement ("Agreement") is entered into as of January 1, 2024, between TechCorp Inc. ("Company") and Acme Corporation ("Client").

1. SERVICES
The Company agrees to provide software development and IT support services as detailed in Exhibit A. The Client shall pay the Company based on the hourly rate specified in Schedule B.

2. CONFIDENTIAL INFORMATION
The Client agrees not to disclose any confidential information without prior written consent. This restriction shall survive termination of this Agreement indefinitely. The Company retains all intellectual property rights.

3. DATA PROCESSING
The Company may process personal data on behalf of the Client. However, the Company does not guarantee any specific level of data security or compliance with privacy regulations. The Client is solely responsible for any data breaches.

4. LIABILITY LIMITATION
In no event shall the Company be liable for any indirect, incidental, or consequential damages, including lost profits, even if advised of such damages. The Company's total liability shall not exceed the fees paid in the preceding 12 months.

5. TERMINATION
This Agreement may be terminated by either party at any time without cause or notice. Upon termination, the Company makes no obligations regarding data deletion or handover.

6. GOVERNING LAW
This Agreement shall be governed by the laws of the State of Delaware, without regard to conflict of law principles.

Executed this day by the authorized representatives of both parties.`;

    const sortedClauses = [...clauses].sort((a, b) => a.startOffset - b.startOffset);
    const segments: Array<{
      text: string;
      clause?: Clause;
      isHighlighted: boolean;
    }> = [];

    let currentIndex = 0;

    for (const clause of sortedClauses) {
      if (currentIndex < clause.startOffset) {
        segments.push({
          text: text.substring(currentIndex, clause.startOffset),
          isHighlighted: false,
        });
      }

      segments.push({
        text: text.substring(clause.startOffset, clause.endOffset),
        clause,
        isHighlighted: true,
      });

      currentIndex = clause.endOffset;
    }

    if (currentIndex < text.length) {
      segments.push({
        text: text.substring(currentIndex),
        isHighlighted: false,
      });
    }

    return segments.map((segment, idx) => {
      if (!segment.isHighlighted) {
        return (
          <span key={idx} className="text-foreground">
            {segment.text}
          </span>
        );
      }

      const clause = segment.clause!;
      const isSelected = selectedClauseId === clause.id;

      return (
        <span
          key={idx}
          className={`${getRiskHighlightClass(
            clause.riskLevel
          )} px-1 py-0.5 rounded cursor-pointer transition-all ${
            isSelected ? 'ring-2 ring-primary' : ''
          }`}
          // onClick={() => onSelectClause(clause)}
        >
          {segment.text}
        </span>
      );
    });
  };

  return (
    <Card className="border-border" id="print-area">
      <CardHeader>
        <CardTitle>Contract Document</CardTitle>
        <CardDescription>
          Highlighted sections indicate identified risks. Click to view details.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Legend */}
          <div className="flex flex-wrap gap-2 pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-sm bg-critical/15 border border-critical"></div>
              <span className="text-xs text-foreground">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-sm bg-high-risk/15 border border-high-risk"></div>
              <span className="text-xs text-foreground">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-sm bg-medium-risk/15 border border-medium-risk"></div>
              <span className="text-xs text-foreground">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-sm bg-low-risk/15 border border-low-risk"></div>
              <span className="text-xs text-foreground">Low</span>
            </div>
          </div>

          {/* Document Text */}
          <div className="prose prose-sm max-w-none space-y-4 text-foreground">
            <p className="whitespace-pre-wrap text-sm leading-relaxed">
              {renderTextWithHighlights()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
