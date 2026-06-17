import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  team: TeamMember[] = [
    {
      name: 'Maya Reyes',
      role: 'Founder & CEO',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80'
    },
    {
      name: 'Daniel Cho',
      role: 'Head of Product',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80'
    },
    {
      name: 'Priya Nair',
      role: 'Operations Lead',
      photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80'
    },
    {
      name: 'Tom Becker',
      role: 'Customer Experience',
      photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80'
    }
  ];
}
