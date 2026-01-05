import { Mail, MessageCircle, Phone, Heart, ArrowLeft, Trash2, Lock, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function Support() {
  const navigate = useNavigate();
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [isClearing, setIsClearing] = useState(false);

  const handleClearAllData = async () => {
    if (password !== '0000') {
      toast.error('Incorrect password');
      return;
    }

    setIsClearing(true);
    
    // Clear all localStorage data
    localStorage.removeItem('habits');
    localStorage.removeItem('goals');
    localStorage.removeItem('journalEntries');
    localStorage.removeItem('detoxChallenges');
    localStorage.removeItem('customChallenges');
    localStorage.removeItem('hasSeenWelcome');
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    toast.success('All data cleared successfully! Refreshing...');
    setIsClearing(false);
    setClearDialogOpen(false);
    setPassword('');
    
    // Refresh the page after a short delay
    setTimeout(() => {
      window.location.href = '/';
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 flex items-center justify-center select-none">
      {/* Neon ambient background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32rem] h-[32rem] bg-neon-pink/4 rounded-full blur-3xl" />
      </div>

      <div className="glass-card p-6 sm:p-10 max-w-2xl w-full relative z-10 animate-fade-in max-h-[90vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 gap-2 text-muted-foreground hover:text-foreground haptic-btn"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <div className="flex flex-col items-center gap-6 pt-8">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Heart className="w-5 h-5 text-neon-pink animate-pulse" />
            <span className="text-lg font-medium">Connect With Us</span>
            <Heart className="w-5 h-5 text-neon-pink animate-pulse" />
          </div>
          
          {/* Contact Options */}
          <div className="flex flex-col gap-3 w-full">
            <a 
              href="mailto:devraj.onemail@gmail.com"
              className="flex items-center gap-4 px-4 py-3 rounded-xl glass-card border-primary/20 hover:border-primary/50 group transition-all duration-300 haptic-btn"
            >
              <div className="p-2.5 rounded-lg bg-neon-purple/20">
                <Mail className="w-5 h-5 text-neon-purple group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Write Us</p>
                <span className="text-sm text-foreground font-medium">devraj.onemail@gmail.com</span>
              </div>
            </a>
            
            <a 
              href="mailto:devraj.main@gmail.com"
              className="flex items-center gap-4 px-4 py-3 rounded-xl glass-card border-neon-cyan/20 hover:border-neon-cyan/50 group transition-all duration-300 haptic-btn"
            >
              <div className="p-2.5 rounded-lg bg-neon-cyan/20">
                <MessageCircle className="w-5 h-5 text-neon-cyan group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Feedback</p>
                <span className="text-sm text-foreground font-medium">devraj.main@gmail.com</span>
              </div>
            </a>
            
            <a 
              href="https://wa.link/dq8h9w"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-4 py-3 rounded-xl glass-card border-neon-green/20 hover:border-neon-green/50 group transition-all duration-300 haptic-btn"
            >
              <div className="p-2.5 rounded-lg bg-neon-green/20">
                <Phone className="w-5 h-5 text-neon-green group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">WhatsApp</p>
                <span className="text-sm text-neon-green font-medium">Chat with us →</span>
              </div>
            </a>
          </div>

          {/* Instagram Section */}
          <div className="w-full pt-4 border-t border-border/30">
            <h3 className="text-center text-sm font-medium text-muted-foreground mb-4">
              Follow on Instagram
            </h3>
            <a 
              href="https://www.instagram.com/ll__dev.raj__ll?igsh=eTMzeGZkaHM4eWFo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-4 px-6 py-4 rounded-xl glass-card border-neon-pink/30 hover:border-neon-pink/60 group transition-all duration-300 haptic-btn"
            >
              <div className="p-3 rounded-xl bg-gradient-to-br from-neon-purple/30 via-neon-pink/30 to-neon-orange/30 group-hover:scale-110 transition-transform duration-500">
                <Instagram className="w-7 h-7 text-neon-pink animate-instagram-glow" />
              </div>
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Instagram</p>
                <span className="text-base font-semibold bg-gradient-to-r from-neon-purple via-neon-pink to-neon-orange bg-clip-text text-transparent">
                  @ll__dev.raj__ll
                </span>
              </div>
            </a>
          </div>

          {/* Clear All Data Section */}
          <div className="w-full pt-4 border-t border-border/30">
            <h3 className="text-center text-sm font-medium text-muted-foreground mb-4">
              Data Management
            </h3>
            <Button
              variant="destructive"
              className="w-full gap-2 haptic-btn"
              onClick={() => setClearDialogOpen(true)}
            >
              <Trash2 className="w-4 h-4" />
              Clear All Data
            </Button>
          </div>

          {/* Footer */}
          <div className="w-full pt-4 border-t border-border/30 text-center">
            <p className="text-xs text-muted-foreground">
              © 2026 All Rights Reserved to @DEVRAJ
            </p>
          </div>
        </div>
      </div>

      {/* Clear Data Confirmation Dialog */}
      <Dialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
        <DialogContent className="glass-card border-destructive/30 max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <Lock className="w-5 h-5" />
              Clear All Data
            </DialogTitle>
            <DialogDescription>
              This action cannot be undone. Enter password to confirm deletion of all habits, goals, and journal entries.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Input
              type="password"
              placeholder="Enter password (0000)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="glass-button border-border/50 focus:border-destructive/50"
              maxLength={4}
            />
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setClearDialogOpen(false);
                setPassword('');
              }}
              className="glass-button haptic-btn"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleClearAllData}
              disabled={isClearing || password.length !== 4}
              className="gap-2 haptic-btn"
            >
              <Trash2 className="w-4 h-4" />
              {isClearing ? 'Clearing...' : 'Clear All'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
