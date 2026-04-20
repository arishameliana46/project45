import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { ChevronLeft, ChevronRight, Search, Eye } from "lucide-react";
import { cn } from "../lib/utils";

interface Review {
  id: string;
  date: string;
  user: string;
  rating: number;
  snippet: string;
  score: number;
  status: "genuine" | "flagged" | "pending";
}

const mockReviews: Review[] = [
  {
    id: "REV-001",
    date: "2024-11-26",
    user: "john.doe@email.com",
    rating: 5,
    snippet: "Amazing hotel with excellent service...",
    score: 0.95,
    status: "genuine",
  },
  {
    id: "REV-002",
    date: "2024-11-26",
    user: "suspicious@email.com",
    rating: 5,
    snippet: "Best hotel ever! Perfect in every way...",
    score: 0.23,
    status: "flagged",
  },
  {
    id: "REV-003",
    date: "2024-11-25",
    user: "guest123@email.com",
    rating: 4,
    snippet: "Nice stay, comfortable rooms...",
    score: 0.78,
    status: "genuine",
  },
  {
    id: "REV-004",
    date: "2024-11-25",
    user: "newuser@email.com",
    rating: 5,
    snippet: "Absolutely fantastic experience...",
    score: 0.45,
    status: "pending",
  },
];

const statusConfig = {
  genuine: { label: "Genuine", variant: "default" as const, className: "bg-success text-success-foreground" },
  flagged: { label: "Flagged", variant: "destructive" as const, className: "" },
  pending: { label: "Pending", variant: "secondary" as const, className: "bg-warning text-warning-foreground" },
};

interface ReviewsTableProps {
  onReviewClick?: (review: Review) => void;
}

export const ReviewsTable = ({ onReviewClick }: ReviewsTableProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const itemsPerPage = 5;

  const filteredReviews = mockReviews.filter(
    (review) =>
      review.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.snippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPages = Math.ceil(filteredReviews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedReviews = filteredReviews.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <CardTitle>Recent Reviews</CardTitle>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="text-center">Rating</TableHead>
                <TableHead>Snippet</TableHead>
                <TableHead className="text-center">Score</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-center">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayedReviews.map((review) => {
                const statusInfo = statusConfig[review.status];
                return (
                  <TableRow key={review.id} className="hover:bg-muted/50">
                    <TableCell className="font-mono text-sm">{review.id}</TableCell>
                    <TableCell className="whitespace-nowrap">{review.date}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{review.user}</TableCell>
                    <TableCell className="text-center">
                      <span className="inline-flex items-center">
                        {"⭐".repeat(review.rating)}
                      </span>
                    </TableCell>
                    <TableCell className="max-w-[300px] truncate">
                      {review.snippet}
                    </TableCell>
                    <TableCell className="text-center">
                      <span
                        className={cn(
                          "font-semibold",
                          review.score >= 0.7 ? "text-success" : 
                          review.score >= 0.5 ? "text-warning" : 
                          "text-destructive"
                        )}
                      >
                        {review.score.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={statusInfo.variant} className={statusInfo.className}>
                        {statusInfo.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onReviewClick?.(review)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredReviews.length)} of{" "}
            {filteredReviews.length} reviews
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
