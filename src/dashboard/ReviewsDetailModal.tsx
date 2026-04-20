import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { CheckCircle, XCircle, AlertTriangle, Shield } from "lucide-react";
import { useState } from "react";
import { cn } from "../lib/utils";

interface ReviewDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  review?: {
    id: string;
    date: string;
    user: string;
    rating: number;
    snippet: string;
    score: number;
    status: "genuine" | "flagged" | "pending";
  };
}

export const ReviewDetailModal = ({
  open,
  onOpenChange,
  review,
}: ReviewDetailModalProps) => {
  const [moderatorNote, setModeratorNote] = useState("");

  if (!review) return null;

  const fullText = `${review.snippet} The staff was incredibly friendly and accommodating. The room was spotless and had a beautiful view. Breakfast was delicious with plenty of options. The location is perfect for exploring the city. Would definitely recommend this hotel to anyone visiting. Will be back again soon!`;

  const metadata = {
    userId: review.user,
    accountAge: "45 days",
    previousReviews: 3,
    source: "Google Reviews",
  };

  const aiResult = {
    score: review.score,
    reason:
      review.score < 0.5
        ? "Multiple suspicious patterns detected: generic language, unusual enthusiasm level, new account with multiple 5-star reviews."
        : review.score < 0.7
        ? "Some concerns about review authenticity. Requires manual verification."
        : "Review appears genuine with natural language patterns and detailed feedback.",
    modelVersion: "gpt-4-turbo-2024-11",
    timestamp: "2024-11-26T10:30:00Z",
  };

  const redFlags =
    review.score < 0.5
      ? [
          "Generic language patterns",
          "Excessive positive sentiment",
          "New account (< 60 days)",
          "Multiple 5-star reviews in short timespan",
        ]
      : review.score < 0.7
      ? ["Limited review history", "Some generic phrases detected"]
      : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Review Details - {review.id}</span>
            <Badge
              variant={review.status === "genuine" ? "default" : review.status === "flagged" ? "destructive" : "secondary"}
              className={cn(
                review.status === "genuine" && "bg-success text-success-foreground",
                review.status === "pending" && "bg-warning text-warning-foreground"
              )}
            >
              {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Submitted on {review.date} by {review.user}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Full Review Text */}
          <div>
            <h3 className="font-semibold mb-2">Full Review</h3>
            <div className="bg-muted p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <span className="text-lg">{"⭐".repeat(review.rating)}</span>
                <span className="ml-2 text-sm text-muted-foreground">
                  ({review.rating}/5)
                </span>
              </div>
              <p className="text-sm">{fullText}</p>
            </div>
          </div>

          {/* Metadata */}
          <div>
            <h3 className="font-semibold mb-2">User Metadata</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">User ID</p>
                <p className="text-sm font-medium">{metadata.userId}</p>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Account Age</p>
                <p className="text-sm font-medium">{metadata.accountAge}</p>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Previous Reviews</p>
                <p className="text-sm font-medium">{metadata.previousReviews}</p>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-xs text-muted-foreground">Source</p>
                <p className="text-sm font-medium">{metadata.source}</p>
              </div>
            </div>
          </div>

          {/* AI Analysis */}
          <div>
            <h3 className="font-semibold mb-2">AI Analysis</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                <span className="text-sm font-medium">Authenticity Score</span>
                <span
                  className={cn(
                    "text-2xl font-bold",
                    aiResult.score >= 0.7 ? "text-success" : 
                    aiResult.score >= 0.5 ? "text-warning" : 
                    "text-destructive"
                  )}
                >
                  {(aiResult.score * 100).toFixed(0)}%
                </span>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <p className="text-sm">{aiResult.reason}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                  <span>Model: {aiResult.modelVersion}</span>
                  <span>•</span>
                  <span>Analyzed: {new Date(aiResult.timestamp).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Red Flags */}
          {redFlags.length > 0 && (
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                Red Flags Detected
              </h3>
              <ul className="space-y-2">
                {redFlags.map((flag, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-2 text-sm bg-destructive/10 p-2 rounded"
                  >
                    <span className="text-destructive">•</span>
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Moderator Notes */}
          <div>
            <h3 className="font-semibold mb-2">Moderator Notes</h3>
            <Textarea
              placeholder="Add your notes here..."
              value={moderatorNote}
              onChange={(e) => setModeratorNote(e.target.value)}
              className="min-h-[100px]"
            />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-4 border-t">
            <Button className="flex-1 sm:flex-none" variant="default">
              <CheckCircle className="h-4 w-4 mr-2" />
              Approve & Publish
            </Button>
            <Button className="flex-1 sm:flex-none" variant="destructive">
              <XCircle className="h-4 w-4 mr-2" />
              Remove Review
            </Button>
            <Button className="flex-1 sm:flex-none" variant="outline">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Manual Investigation
            </Button>
            <Button className="flex-1 sm:flex-none" variant="secondary">
              <Shield className="h-4 w-4 mr-2" />
              Mark as Safe
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
